# WUPHF

> A MERN side project inspired by **The Office's** infamous all-channels-at-once communication startup.

Send a single message and blast it across multiple channels:

* Slack
* Email
* SMS

One message in. Multiple notifications out.

---

## Overview

WUPHF is built around a simple idea: every communication channel behaves the same way from the application's perspective.

Each adapter implements a common interface:

```js
async function send(message) {
  // throws on failure
}

module.exports = { send };
```

Because every channel follows the same contract, the route handler doesn't need to know whether it's talking to Slack, Twilio, Resend, or anything else.

The fan-out logic simply calls `.send()` on each selected adapter and uses `Promise.allSettled()` to ensure that one failure doesn't stop the others.

**Example:**

* Invalid phone number? SMS fails.
* Expired Slack webhook? Slack fails.
* Email still sends.
* Request still completes.

---

## Architecture

Adding a new channel requires only two steps:

1. Create a new adapter in `server/channels/`
2. Register it in the `ADAPTERS` map inside `server/routes/wuphf.js`

No route changes. No business logic changes.

```txt
server/channels/
├── slack.js
├── email.js
├── sms.js
└── your-new-channel.js
```

This keeps channel-specific code isolated while the routing layer remains completely generic.

---

## Setup

### Backend

```bash
cd server
npm install

cp .env.example .env
# Fill in the credentials for whichever channels you want to use

npm run dev
```

### Frontend

```bash
cd client

npx create-react-app .
# (or use Vite if you prefer)

# Drop WuphfPanel.jsx and WuphfPanel.css into src/
# Import <WuphfPanel /> inside App.js

npm start
```

### Partial Configuration Is Fine

You do **not** need all three channels configured to run the application.

If a channel is missing required environment variables, WUPHF returns a channel-specific error while continuing to process the others.

---

## Suggested Build Order

### 1. Start with Slack

Build the smallest possible end-to-end loop:

```txt
React Form
    ↓
Express Route
    ↓
Slack
    ↓
MongoDB Log
    ↓
UI Response
```

Once this works, you've validated the entire architecture.

---

### 2. Add MongoDB Logging

The `WuphfLog` model is already wired into the route, making persistence the next logical step.

---

### 3. Add Email (Resend)

Email requires a bit more setup (such as verifying a sending domain), but the implementation is just as straightforward as Slack.

---

### 4. Add SMS (Twilio)

Save Twilio for last.

Common gotchas:

* Trial accounts can only message verified numbers.
* Numbers must be in **E.164 format**:

```txt
+15551234567
```

Not:

```txt
(555) 123-4567
555-123-4567
555 123 4567
```

Twilio will reject improperly formatted numbers immediately.

---

## Project Structure

```txt
server/
├── channels/
│   ├── channel.interface.js   # Contract documentation
│   ├── slack.js
│   ├── email.js
│   └── sms.js
│
├── models/
│   └── WuphfLog.js
│
├── routes/
│   └── wuphf.js               # POST: fan-out
│                              # GET: message history
│
├── index.js
├── .env.example
└── package.json

client/
└── src/
    ├── WuphfPanel.jsx
    └── WuphfPanel.css
```

---

## Design Principles

* Adapter Pattern for channel integrations
* Loose coupling between routing and delivery providers
* Failure isolation via `Promise.allSettled()`
* Easy extensibility for future channels
* Single responsibility for each adapter

---

## A Note on the Joke

The joke in *The Office* is that nobody actually wants every message delivered through every possible channel.

It's not productivity.

It's noise.

Building WUPHF for real makes that painfully obvious.

The first time a single:

> "Running 5 minutes late"

causes:

* your phone to buzz,
* your inbox to ping,
* and Slack to light up,

you'll understand both Michael's excitement and Ryan's business model better than any pitch deck ever could.

> "Why send a message one way when you can send it five ways?"
