export default async function handler(req, res) {
  const target = req.query.url;

  if (!target) {
    return res.status(400).send("Missing ?url parameter");
  }

  try {
    const response = await fetch(target);
    const text = await response.text();

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("X-Frame-Options", "ALLOWALL");
    res.setHeader("Content-Type", "text/html");

    res.send(text);
  } catch (e) {
    res.status(500).send("Proxy error: " + e.toString());
  }
}
