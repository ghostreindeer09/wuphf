const SLACK_WEBHOOK_URL = process.env.SLACK_WEBHOOK_URL;

/**
 * Slack Incoming Webhooks: create one at api.slack.com/apps -> your app
 * -> Incoming Webhooks -> Add New Webhook to Workspace. Paste the URL
 * it gives you into .env as SLACK_WEBHOOK_URL.
 */
async function send(message) {
  if (!SLACK_WEBHOOK_URL) {
    throw new Error('SLACK_WEBHOOK_URL is not set in .env');
  }

  const res = await fetch(SLACK_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: `📠 WUPHF: ${message}` }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Slack webhook failed (${res.status}): ${body}`);
  }

  return { ok: true, info: 'Posted to Slack' };
}

module.exports = { send };
