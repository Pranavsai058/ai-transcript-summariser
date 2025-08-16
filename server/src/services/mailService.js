const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: +process.env.SMTP_PORT || 587,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

async function sendSummaryEmail({ to = [], subject = "Meeting summary", content = "" }) {
  if (!Array.isArray(to) || to.length === 0) throw new Error("No recipients provided");
  const info = await transporter.sendMail({
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
    to: to.join(","),
    subject,
    text: content
  });
  return info;
}

module.exports = { sendSummaryEmail };
