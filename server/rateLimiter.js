const rateLimit = require('express-rate-limit');

const wuphfLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many WUPHFs. Even Ryan would tell you to slow down. Try again in a few minutes.',
  },
});

module.exports = { wuphfLimiter };
