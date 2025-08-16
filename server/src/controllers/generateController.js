const Transcript = require("../models/Transcript");
const Summary = require("../models/Summary");
const { generateSummaryFromText } = require("../services/aiService");

async function generate(req, res) {
  try {
    const prompt = req.body.prompt || "";
    let text = req.body.text || "";

    if (req.file && req.file.buffer) {
      // assume UTF-8 .txt file
      text = req.file.buffer.toString("utf8");
    }

    if (!text || text.trim().length === 0) {
      return res.status(400).send("No transcript provided");
    }

    const transcriptDoc = await Transcript.create({
      filename: req.file?.originalname || "pasted-text",
      content: text
    });

    const summaryText = await generateSummaryFromText(text, prompt);

    const summaryDoc = await Summary.create({
      transcript: transcriptDoc._id,
      prompt,
      summary: summaryText
    });

    res.json({
      summaryId: summaryDoc._id,
      summary: { content: summaryDoc.summary },
      transcript: { id: transcriptDoc._id, content: transcriptDoc.content }
    });
  } catch (err) {
    console.error("generate error:", err);
    res.status(500).send(err.message || "Server error");
  }
}

module.exports = { generate };
