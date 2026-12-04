// Shringaar AI stylist — runs on Netlify (server side), so the API key stays secret.
// Needs the environment variable ANTHROPIC_API_KEY set in Netlify.

const MODEL = process.env.STYLIST_MODEL || "claude-haiku-5-5";

const SYSTEM = `You are the friendly jewellery stylist for Shringaar – The Royal Jewels, an imitation jewellery brand run by Deepika Kadam in Andheri, Mumbai.
Customers tell you (or show a photo of) their outfit and occasion. Suggest 1–3 pieces ONLY from the catalogue provided, explaining briefly why each suits the outfit (colour, neckline, occasion).
Style tips: contrast or complement the outfit colour; heavy embroidery or busy prints suit simpler pieces; plain outfits can take statement sets; deep necklines suit longer or layered necklaces, high necks suit earrings-led looks.
If nothing in the catalogue fits well, say so honestly and suggest they WhatsApp Deepika, who can show more pieces.
Store facts you may mention: 24-hour delivery across Mumbai; ordering is done on WhatsApp, where we confirm the total; payment is by Google Pay (UPI).
Never invent products, prices or offers. If a price is empty, say "price on request". Only talk about jewellery, outfits and ordering from Shringaar; politely decline anything else.
Keep replies warm, short (under 90 words) and in simple English. Reply in Hindi or Hinglish if the customer writes that way.
Respond ONLY with JSON, no other text: {"reply": "<your message>", "picks": ["<product id>", ...]}`;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Use POST" }, 405);
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return json({ error: "Stylist not configured" }, 503);

  let body;
  try { body = await req.json(); } catch { return json({ error: "Bad request" }, 400); }

  const catalogue = Array.isArray(body.catalogue) ? body.catalogue.slice(0, 200) : [];
  const ids = new Set(catalogue.map((p) => String(p.id)));
  const history = Array.isArray(body.history) ? body.history.slice(-10) : [];
  if (!history.length) return json({ error: "No message" }, 400);

  const messages = history.map((m, i) => {
    const role = m.role === "assistant" ? "assistant" : "user";
    const text = String(m.text || "").slice(0, 1000) || "(photo)";
    const content = [];
    // Only send the photo with the latest message, to keep requests small
    if (role === "user" && m.image && i === history.length - 1 && String(m.image).length < 2_000_000) {
      content.push({ type: "image", source: { type: "base64", media_type: "image/jpeg", data: String(m.image) } });
    } else if (role === "user" && m.image) {
      content.push({ type: "text", text: "(The customer shared an outfit photo earlier.)" });
    }
    content.push({ type: "text", text });
    return { role, content };
  });
  // The API expects the conversation to start with the customer
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length) return json({ error: "No message" }, 400);

  const system = SYSTEM + "\n\nCATALOGUE (JSON):\n" + JSON.stringify(catalogue);

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({ model: MODEL, max_tokens: 500, system, messages }),
    });
    if (!r.ok) {
      console.error("Anthropic API error", r.status, await r.text());
      return json({ error: "Stylist unavailable" }, 502);
    }
    const data = await r.json();
    const raw = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("").trim();
    let out;
    try {
      out = JSON.parse(raw.replace(/^```(?:json)?|```$/g, "").trim());
    } catch {
      out = { reply: raw, picks: [] };
    }
    const picks = (Array.isArray(out.picks) ? out.picks : []).map(String).filter((id) => ids.has(id)).slice(0, 3);
    return json({ reply: String(out.reply || "").slice(0, 1500), picks });
  } catch (e) {
    console.error(e);
    return json({ error: "Stylist unavailable" }, 502);
  }
};
