const mongoose = require("mongoose");

const TranscriptSchema = new mongoose.Schema({
  filename: String,
  content: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Transcript", TranscriptSchema);
