const twilio = require('twilio');

const TWILIO_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_FROM = process.env.TWILIO_FROM_NUMBER; // E.164 format, e.g. +15551234567
const TO_NUMBER = process.env.WUPHF_TO_PHONE; // also E.164, e.g. +15557654321

let client;
function getClient() {
  if (!TWILIO_SID || !TWILIO_TOKEN) {
    throw new Error('TWILIO_ACCOUNT_SID / TWILIO_AUTH_TOKEN not set in .env');
  }
  if (!client) client = twilio(TWILIO_SID, TWILIO_TOKEN);
  return client;
}

/**
 * Twilio: trial accounts can only send to numbers you've verified in
 * the console. Numbers MUST be in E.164 format (+ country code, no
 * spaces/dashes) or the API will reject the request — this trips
 * people up more than anything else with this adapter.
 */
async function send(message) {
  if (!TWILIO_FROM) throw new Error('TWILIO_FROM_NUMBER is not set in .env');
  if (!TO_NUMBER) throw new Error('WUPHF_TO_PHONE is not set in .env');

  const result = await getClient().messages.create({
    body: `WUPHF: ${message}`,
    from: TWILIO_FROM,
    to: TO_NUMBER,
  });

  return { ok: true, info: `Texted ${TO_NUMBER} (sid: ${result.sid})` };
}

module.exports = { send };
