const express = require("express");
const mysql = require("mysql2"); // to look realistic
const router = express.Router();

router.get("/search", (req, res) => {
  const username = req.query.username || "";

  // VULN-ID: SQLI-001
  const query = "SELECT * FROM users WHERE username = '" + username + "';";

  // VULN-ID: SECRET-001
  const fakeDbConfig = {
    host: "localhost",
    user: "root",
    password: "password123",
    database: "vuln_lab"
  };

  res.json({
    simulated: true,
    query,
    fakeDbConfig,
    fakeResults: [{ id: 1, username, role: "tester" }]
  });
});

module.exports = router;
