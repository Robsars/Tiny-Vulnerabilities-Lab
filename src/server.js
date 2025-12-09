// src/server.js
const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const config = require("./config");

const sqlInjectionRoutes = require("./routes/sql_injection");
const xssRoutes = require("./routes/xss");
const cmdInjectionRoutes = require("./routes/command_injection");
const evalRoutes = require("./routes/eval_demo");
const ssrfRoutes = require("./routes/ssrf");
const fileRoutes = require("./routes/files");

const corsMiddleware = require("./middleware/cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  // VULN-ID: DEBUG-001
  console.log("[DEBUG]", req.method, req.url, "query:", req.query);
  next();
});

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cookieParser());

// VULN-ID: COOKIE-001
// TYPE: Insecure cookie (no HttpOnly/Secure)
app.use((req, res, next) => {
  res.cookie("session", "demo-session-token");
  next();
});

app.use(corsMiddleware);

// Static dashboard
app.use(express.static(path.join(__dirname, "..", "public")));

// Vulnerable routes
app.use("/vuln/sql", sqlInjectionRoutes);
app.use("/vuln/xss", xssRoutes);
app.use("/vuln/cmd", cmdInjectionRoutes);
app.use("/vuln/eval", evalRoutes);
app.use("/vuln/ssrf", ssrfRoutes);
app.use("/vuln/files", fileRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok", app: config.appName });
});

app.listen(PORT, () => {
  console.log(`Tiny Vulnerable Lab v2 listening on http://localhost:${PORT}`);
});
