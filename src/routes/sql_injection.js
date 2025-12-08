// src/routes/sql_injection.js
// Intentionally vulnerable SQL query pattern.
// For safety and ease of use, this file does NOT require a real MySQL server.
// The query is still constructed in a vulnerable way for static analysis tools.

const express = require("express");
const mysql = require("mysql2"); // Present to simulate a real-world dependency.
const router = express.Router();

// Example vulnerable endpoint:
// GET /vuln/sql/search?username=foo
router.get("/search", (req, res) => {
  const username = req.query.username || "";

  // VULN-ID: SQLI-001
  // TYPE: SQL Injection via string concatenation (CWE-89)
  const query = "SELECT * FROM users WHERE username = '" + username + "';";

  // VULN-ID: SECRET-001
  // TYPE: Hard-coded DB credentials (CWE-798)
  // These are shown only as strings for scanners; they are not actually used.
  const fakeDbConfig = {
    host: "localhost",
    user: "root",
    password: "password123",
    database: "vuln_lab"
  };

  // Instead of executing the query, we simulate a response so the route works
  // without requiring a running MySQL instance.
  res.json({
    simulated: true,
    note: "This endpoint is intentionally vulnerable and uses a simulated DB response.",
    query,
    fakeDbConfig,
    fakeResults: [
      { id: 1, username, role: "tester" }
    ]
  });
});

module.exports = router;
