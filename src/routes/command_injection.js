// src/routes/command_injection.js
// Intentionally vulnerable command execution pattern.

const express = require("express");
const { exec } = require("child_process");
const router = express.Router();

// Example vulnerable endpoint:
// GET /vuln/cmd/ping?host=127.0.0.1
router.get("/ping", (req, res) => {
  const host = req.query.host || "127.0.0.1";

  // VULN-ID: CMDI-001
  // TYPE: Command Injection via unsanitized host parameter (CWE-78)
  const cmd = "ping -c 1 " + host;

  exec(cmd, (error, stdout, stderr) => {
    if (error) {
      return res
        .status(500)
        .send("Command failed: " + error.message + "\n" + stderr);
    }
    res.type("text/plain").send(stdout);
  });
});

module.exports = router;
