const RESEND_API_KEY = process.env.RESEND_API_KEY;
const FROM_EMAIL = process.env.WUPHF_FROM_EMAIL || 'wuphf@yourdomain.com';
const TO_EMAIL = process.env.WUPHF_TO_EMAIL;

/**
 * Resend (resend.com): free tier is generous and the API is a single
 * POST, which makes it a good second integration after Slack.
 * Sign up, verify a sending domain (or use their sandbox domain while
 * testing), grab an API key, drop it in .env as RESEND_API_KEY.
 */
async function send(message) {
  if (!RESEND_API_KEY) throw new Error('RESEND_API_KEY is not set in .env');
  if (!TO_EMAIL) throw new Error('WUPHF_TO_EMAIL is not set in .env');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      subject: 'You\u2019ve been WUPHF\u2019d',
      text: message,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend failed (${res.status}): ${body}`);
  }

  return { ok: true, info: `Emailed ${TO_EMAIL}` };
}

module.exports = { send };
