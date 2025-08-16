import React, { useState } from "react";
import { generateSummary } from "../../api";

export default function UploadForm({ onText, onGenerate, prompt }) {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await generateSummary({ file, text: text || null, prompt });
      // result: { summary, transcript, summaryId }
      onGenerate(result);
      if (onText) onText(result.transcript?.content || text);
    } catch (err) {
      alert("Generate failed: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleGenerate} style={{ marginBottom: 20 }}>
      <div>
        <label>Upload transcript (txt) or paste below:</label>
        <input
          type="file"
          accept=".txt"
          onChange={(e) => {
            setFile(e.target.files[0]);
            setText("");
          }}
        />
      </div>

      <div style={{ marginTop: 8 }}>
        <textarea
          placeholder="Or paste transcript text..."
          value={text}
          onChange={(e) => { setText(e.target.value); setFile(null); }}
          rows={8}
          style={{ width: "100%" }}
        />
      </div>

      <button type="submit" disabled={loading} style={{ marginTop: 8 }}>
        {loading ? "Generating..." : "Generate Summary"}
      </button>
    </form>
  );
}
