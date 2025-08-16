const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000/api";

export async function generateSummary({ file, text, prompt }) {
  const form = new FormData();
  if (file) form.set("file", file);
  if (text) form.set("text", text);
  form.set("prompt", prompt || "");

  const res = await fetch(`${API_BASE}/generate`, {
    method: "POST",
    body: form
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function shareSummary({ summaryId, content, recipients }) {
  const res = await fetch(`${API_BASE}/share`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ summaryId, content, recipients })
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function saveEdits(summaryId, editedContent) {
  const res = await fetch(`${API_BASE}/save-edits`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ summaryId, editedContent })
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function fetchSummary(id) {
  const res = await fetch(`${API_BASE}/summary/${id}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
