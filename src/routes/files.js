const express = require("express");
const path = require("path");
const fs = require("fs");
const router = express.Router();

router.get("/read", (req, res) => {
  const name = req.query.name || "README.md";

  // VULN-ID: PATH-001
  const filePath = path.join(__dirname, "..", "..", name);

  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) return res.status(404).send("File not found");
    res.type("text/plain").send(data.slice(0, 400) + "\n... (truncated)");
  });
});

module.exports = router;
