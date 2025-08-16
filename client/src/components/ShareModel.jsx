import React, { useState } from "react";
import { shareSummary } from "../../api";

export default function ShareModal({ open = true, onClose, summary }) {
  const [recipients, setRecipients] = useState("");
  const [sending, setSending] = useState(false);

  if (!open) return null;

  async function handleShare() {
    if (!recipients) return alert("Enter recipient emails, comma separated.");
    setSending(true);
    try {
      const content = summary?.editedContent || summary?.summary?.content || "";
      await shareSummary({ summaryId: summary.summaryId, content, recipients: recipients.split(",").map(s => s.trim()) });
      alert("Shared successfully.");
      onClose();
    } catch (err) {
      alert("Share failed: " + err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <div style={{
      position: "fixed", left: 0, right: 0, top: 0, bottom: 0,
      background: "rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      <div style={{ background: "#fff", padding: 16, width: 480, borderRadius: 8 }}>
        <h3>Share summary</h3>
        <div>
          <label>Recipients (comma separated)</label>
          <input
            value={recipients}
            onChange={(e) => setRecipients(e.target.value)}
            style={{ width: "100%", marginTop: 6 }}
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <button onClick={handleShare} disabled={sending}>
            {sending ? "Sending..." : "Send"}
          </button>
          <button onClick={onClose} style={{ marginLeft: 8 }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
