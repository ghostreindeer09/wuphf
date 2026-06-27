# wuphf-cli

WUPHF it from the terminal, in character. Rewrites your message in the
voice of an Office character (via Gemini's free API), then sends it
through your already-deployed WUPHF backend.

## Why CLI-side rewriting

This deliberately doesn't touch your deployed Render backend at all.
The character rewrite happens here, locally, before the message ever
hits `/api/wuphf` — so your Gemini key lives only on your laptop, never
in a public environment variable, and your backend's rate limiter /
validation middleware doesn't need to know personalities exist.

## Setup

```bash
npm install
cp .env.example .env
```

Get a free Gemini API key at https://aistudio.google.com (Google
login, no credit card) and paste it into `.env`:

```
GEMINI_API_KEY=your_key_here
```

`WUPHF_API_BASE` already points at your live Render URL by default —
change it if that URL ever changes.

## Install it as a real `wuphf` command

```bash
npm link
```

This makes `wuphf` available anywhere in your terminal, not just
inside this folder. (Undo with `npm unlink` if you ever want to remove it.)

## Usage

List characters:

```bash
wuphf characters
```

Send as yourself, no rewrite, default channel (email):

```bash
wuphf send "running 5 minutes late"
```

Send as Dwight:

```bash
wuphf send "running 5 minutes late" --as dwight
```

Preview the rewrite without actually sending anything:

```bash
wuphf send "running 5 minutes late" --as creed --dry-run
```

Send to multiple channels:

```bash
wuphf send "we need to talk" --as angela --channel email sms
```

## Roster

michael, dwight, jim, creed, kevin, phyllis, angela, pam, darryl

Each character's voice is defined in `characters/roster.js` — short,
specific descriptions of verbal tics rather than vague "funny" labels,
since specific descriptions produce funnier, more recognizable rewrites
than generic ones.
