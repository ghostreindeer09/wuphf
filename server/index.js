require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const wuphfRoutes = require('./routes/wuphf');
const { corsOptions } = require('./corsOptions');

const app = express();

app.set('trust proxy', 1);

app.use(cors(corsOptions));
app.use(express.json());
app.use('/api/wuphf', wuphfRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/wuphf';

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`WUPHF server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
