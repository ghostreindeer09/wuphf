const express = require('express');
const router = express.Router();
const WuphfLog = require('../models/WuphfLog');

// Map of channel name -> adapter module. Adding a new channel later
// means: write server/channels/discord.js, add one line here, done.
const ADAPTERS = {
  slack: require('../channels/slack'),
  email: require('../channels/email'),
  sms: require('../channels/sms'),
};

router.post('/', async (req, res) => {
  const { message, channels } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'message (string) is required' });
  }
  if (!Array.isArray(channels) || channels.length === 0) {
    return res.status(400).json({ error: 'channels must be a non-empty array' });
  }

  const unknown = channels.filter((c) => !ADAPTERS[c]);
  if (unknown.length > 0) {
    return res.status(400).json({ error: `Unknown channel(s): ${unknown.join(', ')}` });
  }

  // allSettled, NOT all — one channel failing must not cancel the others.
  // This is the whole point of the fan-out: SMS rejecting your phone
  // number format shouldn't stop the Slack message from going out.
  const settled = await Promise.allSettled(
    channels.map((channel) => ADAPTERS[channel].send(message))
  );

  const results = settled.map((result, i) => {
    const channel = channels[i];
    if (result.status === 'fulfilled') {
      return { channel, status: 'success', info: result.value.info };
    }
    return { channel, status: 'failed', error: result.reason.message };
  });

  const log = await WuphfLog.create({ message, channels: results });

  res.json({ logId: log._id, results });
});

router.get('/history', async (req, res) => {
  const logs = await WuphfLog.find().sort({ createdAt: -1 }).limit(50);
  res.json(logs);
});

module.exports = router;
