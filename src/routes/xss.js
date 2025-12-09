const express = require("express");
const router = express.Router();

router.get("/comment", (req, res) => {
  const text = req.query.text || "No comment provided.";

  // VULN-ID: XSS-001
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
