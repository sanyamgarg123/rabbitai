const mongoose = require('mongoose');

const UploadSchema = new mongoose.Schema({
  email: { type: String, required: true },
  filename: { type: String, required: true },
  summary: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Upload', UploadSchema);
