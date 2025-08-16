import React from "react";

export default function PromptEditor({ prompt, setPrompt }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label>Instruction / Prompt</label>
      <input
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        style={{ width: "100%", padding: "6px", marginTop: 6 }}
      />
    </div>
  );
}
