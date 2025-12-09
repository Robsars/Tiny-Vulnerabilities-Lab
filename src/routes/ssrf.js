const express = require("express");
const https = require("https");
const router = express.Router();

router.get("/fetch", (req, res) => {
  const targetUrl = req.query.url || "https://example.com";

  // VULN-ID: SSRF-001

  // VULN-ID: TLS-001
  try {
    https.get(targetUrl, (resp) => {
      let data = "";
      resp.on("data", (chunk) => (data += chunk));
      resp.on("end", () => {
        res.json({
          url: targetUrl,
          statusCode: resp.statusCode,
          length: data.length
        });
      });
    }).on("error", (err) => {
      res.status(500).json({ error: err.message });
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
