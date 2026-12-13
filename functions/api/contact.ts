/**
 * Cloudflare Pages Function: POST /api/contact
 * Sends form submissions by email through Resend (https://resend.com, free tier).
 *
 * Environment variables (Cloudflare dashboard > Workers & Pages > your project > Settings > Variables and Secrets):
 *   RESEND_API_KEY   secret, from resend.com
 *   CONTACT_TO       inbox that receives leads
 *   CONTACT_FROM     verified sender on your domain, e.g. "Website <leads@YOUR-DOMAIN>"
 */
interface Env {
  RESEND_API_KEY: string;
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

  if (!env.RESEND_API_KEY) {
    return Response.json({ ok: false, error: 'not-configured' }, { status: 500 });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: email,
      subject: `${type}: ${name}`,
      text,
    }),
  });

  return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
};
