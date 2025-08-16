import React, { useState, useEffect } from "react";

export default function SummaryEditor({ summary, setSummary, openShare }) {
  const [local, setLocal] = useState("");

  useEffect(() => {
    setLocal(summary?.editedContent || summary?.summary?.content || "");
  }, [summary]);

  if (!summary) return null;

  return (
    <div style={{ border: "1px solid #eee", padding: 12, borderRadius: 6 }}>
      <h3>Generated summary</h3>
      <textarea
        rows={10}
        value={local}
        onChange={(e) => setLocal(e.target.value)}
        style={{ width: "100%" }}
      />
      <div style={{ marginTop: 8 }}>
        <button
          onClick={() => {
            // reflect edits in parent
            setSummary({
              ...summary,
              editedContent: local
            });
            alert("Edits saved!");
          }}
        >
          Save edits
        </button>
        <button onClick={openShare} style={{ marginLeft: 8 }}>
          Share via email
        </button>
      </div>
    </div>
  );
}
