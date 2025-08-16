const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const SummarySchema = new Schema({
  transcript: { type: Schema.Types.ObjectId, ref: "Transcript" },
  prompt: String,
  summary: { type: String },
  edited: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Summary", SummarySchema);
