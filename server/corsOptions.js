const ALLOWED_ORIGINS = [
  'http://localhost:3000',
  'https://wuphf-ashen.vercel.app',
];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || ALLOWED_ORIGINS.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
};

module.exports = { corsOptions };
