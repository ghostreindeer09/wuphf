# WUPHF

A MERN side project based on the Office's infamous all-channels-at-once
communication startup. One message in, fanned out to Slack, Email, and SMS.

## Why this structure

Every channel (`server/channels/*.js`) implements the same shape:

```js
async function send(message) { ... }   // throws on failure
module.exports = { send };
```

The route in `server/routes/wuphf.js` doesn't know or care how Slack
differs from Twilio — it just calls `.send()` on whichever adapters were
selected and uses `Promise.allSettled` so one channel failing (bad phone
number, expired API key, whatever) doesn't take down the others. Adding
a 4th channel later means: write one new file in `channels/`, add one
line to the `ADAPTERS` map in `routes/wuphf.js`. Nothing else changes.

## Setup

```bash
cd server
npm install
cp .env.example .env   # fill in the keys for whichever channels you're using
npm run dev
```

```bash
cd client
npx create-react-app .   # or vite, if you'd rather
# drop WuphfPanel.jsx + WuphfPanel.css into src/, import <WuphfPanel /> in App.js
npm start
```

You don't need all three channels configured to start — the route
returns a per-channel error for anything missing its env vars, it just
won't crash the others.

## Suggested build order

1. **Slack only.** Get a webhook URL, wire up the full pipe
   (React form -> Express route -> Slack -> MongoDB log -> back to UI).
   This is the smallest possible end-to-end loop, and once it works
   you've proven the whole architecture.
2. **Add MongoDB logging** if you haven't already — `WuphfLog` model is
   already wired into the route.
3. **Add Email** via Resend. Slightly more setup (verify a sending
   domain) but the API call itself is just as simple as Slack's.
4. **Add SMS via Twilio last.** It's the one most likely to bite you —
   trial accounts can only text verified numbers, and phone numbers
   *must* be in E.164 format (`+15551234567`, no spaces or dashes) or
   the API rejects the request outright.

## Files

```
server/
  channels/
    channel.interface.js   <- the contract (not imported, just docs)
    slack.js
    email.js
    sms.js
  models/
    WuphfLog.js
  routes/
    wuphf.js                <- POST / fans out, GET /history reads log
  index.js
  .env.example
  package.json
client/
  src/
    WuphfPanel.jsx
    WuphfPanel.css
```

## A note on the joke

The show's gag is that nobody wants every message blasted to every
channel at once — it's noise, not utility. Building it for real makes
that case for you: once you see your phone buzz, inbox ping, and Slack
light up for one "running 5 min late," you'll understand Michael's
enthusiasm and Ryan's business model in a way no pitch deck could teach
you.
