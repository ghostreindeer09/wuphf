const mongoose = require('mongoose');

const channelResultSchema = new mongoose.Schema(
  {
    channel: { type: String, required: true }, // 'slack' | 'email' | 'sms'
    status: { type: String, enum: ['success', 'failed'], required: true },
    info: { type: String }, // success detail, e.g. "Posted to Slack"
    error: { type: String }, // failure detail, e.g. error.message
  },
  { _id: false }
);

const wuphfLogSchema = new mongoose.Schema({
  message: { type: String, required: true },
  channels: [channelResultSchema],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('WuphfLog', wuphfLogSchema);
