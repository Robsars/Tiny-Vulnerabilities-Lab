// src/routes/xss.js
// Intentionally vulnerable reflected XSS pattern.

const express = require("express");
const router = express.Router();

// Example vulnerable endpoint:
// GET /vuln/xss/comment?text=<script>alert(1)</script>
router.get("/comment", (req, res) => {
  const text = req.query.text || "No comment provided.";

  // VULN-ID: XSS-001
  // TYPE: Reflected XSS via unsanitized user input in HTML (CWE-79)
  const html = `
    <!doctype html>
    <html lang="en">
    <head>
      <meta charset="utf-8" />
      <title>Comment Viewer</title>
    </head>
    <body>
      <h1>Latest Comment</h1>
      <p>${text}</p>
      <a href="/">Back to dashboard</a>
    </body>
    </html>
  `;

  res.send(html);
});

module.exports = router;
