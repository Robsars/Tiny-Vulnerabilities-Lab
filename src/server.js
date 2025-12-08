// src/server.js
// Tiny Vulnerable Lab main server.
// Intentionally insecure patterns for static analysis / security scanner testing.

const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const config = require("./config");

const sqlInjectionRoutes = require("./routes/sql_injection");
const xssRoutes = require("./routes/xss");
const cmdInjectionRoutes = require("./routes/command_injection");

const app = express();
const PORT = process.env.PORT || 3000;

// Basic logging middleware (intentionally verbose)
app.use((req, res, next) => {
  // VULN-ID: DEBUG-001
  // TYPE: Overly verbose debug logging (may expose sensitive info)
  console.log("[DEBUG]", req.method, req.url, "query:", req.query);
  next();
});

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Static dashboard
app.use(express.static(path.join(__dirname, "..", "public")));

// Vulnerable routes
app.use("/vuln/sql", sqlInjectionRoutes);
app.use("/vuln/xss", xssRoutes);
app.use("/vuln/cmd", cmdInjectionRoutes);

// Simple health check (non-vulnerable)
app.get("/health", (req, res) => {
  res.json({ status: "ok", app: config.appName });
});

app.listen(PORT, () => {
  console.log(`Tiny Vulnerable Lab listening on http://localhost:${PORT}`);
});
