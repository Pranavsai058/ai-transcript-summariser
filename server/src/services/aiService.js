const fetch = (...args) =>
  import('node-fetch').then(({ default: fetch }) => fetch(...args));

const GROQ_API_KEY = process.env.GROQ_API_KEY;

async function generateSummaryFromText(text, prompt) {
  if (!GROQ_API_KEY) throw new Error("GROQ_API_KEY not configured");

  const system = "You are a helpful assistant that creates clear, structured meeting summaries.";
  const user = `Prompt: ${prompt}\n\nTranscript:\n${text}`;

  const url = "https://api.groq.com/openai/v1/chat/completions";
  const headers = {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${GROQ_API_KEY}`
  };
    const body = {
    model: "gemma2-9b-it",  // Or try "gemma-7b-it"
    messages: [
      { role: "system", content: system },
      { role: "user", content: user }
    ],
    max_tokens: 700
  };


  const resp = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body)
  });

  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error("Groq failed: " + txt);
  }

  const data = await resp.json();
  const content = data.choices?.[0]?.message?.content?.trim();
  if (!content) throw new Error("No content from Groq");
  return content;
}

module.exports = { generateSummaryFromText };
