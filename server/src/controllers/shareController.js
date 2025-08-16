const Summary = require("../models/Summary");
const { sendSummaryEmail } = require("../services/mailService");

async function share(req, res) {
  try {
    const { summaryId, content, recipients } = req.body;
    let finalContent = content;

    if (summaryId && !finalContent) {
      const s = await Summary.findById(summaryId).populate("transcript");
      if (!s) return res.status(404).send("Summary not found");
      finalContent = s.edited || s.summary;
    }
    if (!finalContent) return res.status(400).send("No content to send");
    if (!recipients || !Array.isArray(recipients) || recipients.length === 0) return res.status(400).send("Recipients required");

    await sendSummaryEmail({ to: recipients, subject: "Shared meeting summary", content: finalContent });

    res.json({ ok: true });
  } catch (err) {
    console.error("share error:", err);
    res.status(500).send(err.message || "Server error");
  }
}

module.exports = { share };
