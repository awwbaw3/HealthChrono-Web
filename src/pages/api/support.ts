import type { APIRoute } from 'astro';

export const prerender = false;

const RESEND_API_URL = 'https://api.resend.com/emails';
const DEFAULT_FROM_EMAIL = 'HealthChrono Support <healthchrono@drit.ninja>';
const DEFAULT_TO_EMAIL = 'healthchrono@drit.ninja';

interface SupportPayload {
  name: string;
  email: string;
  platform: string;
  topic: string;
  subject: string;
  message: string;
  formType: 'support' | 'deletion';
  website: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

async function parseRequestBody(request: Request): Promise<SupportPayload> {
  const contentType = request.headers.get('content-type') || '';
  let raw: Record<string, unknown> = {};

  if (contentType.includes('application/json')) {
    raw = (await request.json()) as Record<string, unknown>;
  } else {
    const formData = await request.formData();
    raw = Object.fromEntries(formData.entries());
  }

  return {
    name: cleanString(raw.name, 120),
    email: cleanString(raw.email, 200),
    platform: cleanString(raw.platform, 60) || 'Not specified',
    topic: cleanString(raw.topic, 80) || 'General Support',
    subject: cleanString(raw.subject, 160),
    message: cleanString(raw.message, 4000),
    formType: raw.formType === 'deletion' ? 'deletion' : 'support',
    website: cleanString(raw.website, 200),
  };
}

async function sendResendEmail(
  apiKey: string,
  primaryFrom: string,
  fallbackFrom: string,
  payload: {
    to: string[];
    reply_to?: string;
    subject: string;
    html: string;
    text: string;
  },
): Promise<{ id?: string; error?: string }> {
  const sendOnce = async (fromAddress: string) =>
    fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        ...payload,
      }),
    });

  let res = await sendOnce(primaryFrom);
  if (
    !res.ok &&
    (res.status === 403 || res.status === 422) &&
    fallbackFrom &&
    fallbackFrom !== primaryFrom
  ) {
    res = await sendOnce(fallbackFrom);
  }

  if (!res.ok) {
    const errBody = await res.text().catch(() => '');
    return { error: `Resend API error (${res.status}): ${errBody.slice(0, 240)}` };
  }

  const data = (await res.json().catch(() => ({}))) as { id?: string };
  return { id: data.id };
}

function expectsJson(request: Request): boolean {
  const accept = request.headers.get('accept') || '';
  const requestedWith = request.headers.get('x-requested-with') || '';
  return (
    accept.includes('application/json') ||
    requestedWith.toLowerCase() === 'fetch'
  );
}

export const POST: APIRoute = async ({ request }) => {
  const isJsonClient = expectsJson(request);

  let data: SupportPayload;
  try {
    data = await parseRequestBody(request);
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid form submission.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  // Honeypot trap: silently accept bot submissions without sending mail
  if (data.website) {
    if (isJsonClient) {
      return new Response(JSON.stringify({ ok: true, id: 'honeypot' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(null, {
      status: 303,
      headers: { Location: '/support-success' },
    });
  }

  if (!data.name || !isValidEmail(data.email) || !data.message) {
    const errMsg =
      'Please enter your name, a valid email address, and your message.';
    if (isJsonClient) {
      return new Response(JSON.stringify({ ok: false, error: errMsg }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(errMsg, {
      status: 400,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    const errMsg = 'Email delivery service is not configured on this server.';
    return new Response(JSON.stringify({ ok: false, error: errMsg }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const primaryFrom = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL;
  const fallbackFrom =
    process.env.RESEND_FALLBACK_FROM_EMAIL || DEFAULT_FROM_EMAIL;
  const supportTo = process.env.SUPPORT_TO_EMAIL || DEFAULT_TO_EMAIL;

  const isDeletion =
    data.formType === 'deletion' ||
    data.topic.toLowerCase().includes('deletion');
  const ticketTypeLabel = isDeletion
    ? 'Account & Data Deletion Request'
    : 'Support Ticket';
  const emailSubject = `[HealthChrono ${isDeletion ? 'Deletion Request' : data.topic}] ${data.subject || data.name}`;

  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safePlatform = escapeHtml(data.platform);
  const safeTopic = escapeHtml(data.topic);
  const safeSubject = escapeHtml(data.subject || 'N/A');
  const safeMessage = escapeHtml(data.message).replace(/\n/g, '<br />');

  const deskResult = await sendResendEmail(apiKey, primaryFrom, fallbackFrom, {
    to: [supportTo],
    reply_to: data.email,
    subject: emailSubject,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #065f46; border-bottom: 2px solid #d1fae5; padding-bottom: 8px;">New HealthChrono ${escapeHtml(ticketTypeLabel)}</h2>
        <p><strong>From:</strong> ${safeName} (${safeEmail})</p>
        <p><strong>Topic:</strong> ${safeTopic}</p>
        <p><strong>Platform:</strong> ${safePlatform}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px; margin-top: 12px;">
          <p style="margin: 0; line-height: 1.5;">${safeMessage}</p>
        </div>
        <p style="font-size: 12px; color: #64748b; margin-top: 16px;">Submitted via gethealthchrono.com</p>
      </div>
    `,
    text: [
      `New HealthChrono ${ticketTypeLabel}`,
      `From: ${data.name} (${data.email})`,
      `Topic: ${data.topic}`,
      `Platform: ${data.platform}`,
      `Subject: ${data.subject || 'N/A'}`,
      '',
      data.message,
    ].join('\n'),
  });

  if (deskResult.error) {
    console.error('[api/support] Failed to send support ticket:', deskResult.error);
    if (isJsonClient) {
      return new Response(
        JSON.stringify({
          ok: false,
          error:
            'Unable to send your request right now. Please email healthchrono@drit.ninja directly.',
        }),
        { status: 502, headers: { 'Content-Type': 'application/json' } },
      );
    }
    return new Response('Unable to deliver ticket right now. Please email healthchrono@drit.ninja.', {
      status: 502,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  // Best-effort confirmation receipt to the user
  await sendResendEmail(apiKey, primaryFrom, fallbackFrom, {
    to: [data.email],
    reply_to: supportTo,
    subject: isDeletion
      ? 'HealthChrono: Data Deletion Request Received'
      : 'HealthChrono Support: We Received Your Message',
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #065f46;">Thanks for contacting HealthChrono</h2>
        <p>Hi ${safeName},</p>
        <p>We received your <strong>${escapeHtml(ticketTypeLabel)}</strong>${isDeletion ? ' and will verify and process it within 3 business days' : ' and our support team will reply within 24 hours'}.</p>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px; margin: 14px 0;">
          <p style="margin: 0 0 6px 0; font-size: 13px; color: #475569;"><strong>Topic:</strong> ${safeTopic} &bull; <strong>Platform:</strong> ${safePlatform}</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.5;">${safeMessage}</p>
        </div>
        <p style="font-size: 12px; color: #64748b;">Need to add details? Reply to this email or write to healthchrono@drit.ninja.</p>
      </div>
    `,
    text: [
      `Hi ${data.name},`,
      '',
      `We received your ${ticketTypeLabel} and will respond ${isDeletion ? 'within 3 business days' : 'within 24 hours'}.`,
      `Topic: ${data.topic} | Platform: ${data.platform}`,
      '',
      data.message,
    ].join('\n'),
  });

  if (isJsonClient) {
    return new Response(
      JSON.stringify({ ok: true, id: deskResult.id ?? 'sent' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  }

  return new Response(null, {
    status: 303,
    headers: { Location: '/support-success' },
  });
};
