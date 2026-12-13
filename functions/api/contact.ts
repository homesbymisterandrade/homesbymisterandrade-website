/**
 * Cloudflare Pages Function: POST /api/contact
 * Emails each form submission to you through Cloudflare Email Service (Email Sending).
 *
 * Settings (Cloudflare dashboard > Workers & Pages > homesbymisterandrade > Settings > Variables and Secrets):
 *   CF_ACCOUNT_ID     your Cloudflare account ID (text)
 *   CF_EMAIL_TOKEN    API token with "Email Sending: Edit" permission (secret)
 *   CONTACT_TO        inbox that receives leads (text)
 *   CONTACT_FROM      sender on your domain, e.g. leads@YOUR-DOMAIN (text)
 */
interface Env {
  CF_ACCOUNT_ID: string;
  CF_EMAIL_TOKEN: string;
  CONTACT_TO: string;
  CONTACT_FROM: string;
}

const clean = (v: unknown, max = 2000) => String(v ?? '').replace(/[<>]/g, '').trim().slice(0, max);

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields
  if (clean(data.company)) return Response.json({ ok: true });

  const name = clean(data.name, 120);
  const email = clean(data.email, 200);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, error: 'invalid' }, { status: 422 });
  }

  const type = clean(data.type, 30) === 'valuation' ? 'Home valuation request' : 'Website contact';
  const fields = [
    ['Name', name],
    ['Email', email],
    ['Phone', clean(data.phone, 40)],
    ['Interest', clean(data.interest, 120)],
    ['Property address', clean(data.address, 300)],
    ['Timeline', clean(data.timeline, 120)],
    ['Preferred language', clean(data.lang, 10)],
    ['Message', clean(data.message)],
  ].filter(([, v]) => v);

  const text = fields.map(([k, v]) => `${k}: ${v}`).join('\n');

  if (!env.CF_EMAIL_TOKEN || !env.CF_ACCOUNT_ID || !env.CONTACT_TO || !env.CONTACT_FROM) {
    return Response.json({ ok: false, error: 'not-configured' }, { status: 500 });
  }

  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/email/sending/send`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.CF_EMAIL_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: { address: env.CONTACT_FROM, name: 'Homes by Mr. Andrade Website' },
      to: env.CONTACT_TO,
      reply_to: email,
      subject: `${type}: ${name}`,
      text,
    }),
  });

  if (!res.ok) console.log('Email send failed', res.status, await res.text());
  return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
};
