const allowedOrigins = new Set([
  "https://gagan-c26101.github.io",
  "http://localhost:3000",
  "http://127.0.0.1:3000"
]);

export default function handler(req, res) {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }

  if (req.method === "OPTIONS") return res.status(204).end();
  if (origin && !allowedOrigins.has(origin)) {
    return res.status(403).json({ error: "Origin is not allowed." });
  }
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET, OPTIONS");
    return res.status(405).json({ error: "Method not allowed." });
  }
  return res.status(200).json({
    ok: true,
    aiEnabled: Boolean(process.env.GEMINI_API_KEY)
  });
}
