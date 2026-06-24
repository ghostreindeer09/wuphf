const MAX_MESSAGE_LENGTH = 280;
const VALID_CHANNELS = ['slack', 'email', 'sms'];

function validateWuphfRequest(req, res, next) {
  const { message, channels } = req.body;

  if (typeof message !== 'string' || message.trim().length === 0) {
    return res.status(400).json({ error: 'message is required' });
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({
      error: `message must be ${MAX_MESSAGE_LENGTH} characters or fewer`,
    });
  }

  if (!Array.isArray(channels) || channels.length === 0) {
    return res.status(400).json({ error: 'channels must be a non-empty array' });
  }

  if (channels.length > VALID_CHANNELS.length) {
    return res.status(400).json({ error: 'too many channels specified' });
  }

  const unknown = channels.filter((c) => !VALID_CHANNELS.includes(c));
  if (unknown.length > 0) {
    return res.status(400).json({ error: `Unknown channel(s): ${unknown.join(', ')}` });
  }

  req.body.message = message.trim();
  next();
}

module.exports = { validateWuphfRequest };
