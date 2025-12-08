// src/config.js
// Intentionally insecure configuration for testing scanners.

module.exports = {
  // VULN-ID: SECRET-002
  // TYPE: Hard-coded application secret (CWE-798)
  jwtSecret: "super-secret-dev-key-123456",

  // VULN-ID: SECRET-003
  // TYPE: Hard-coded API-style key (CWE-798)
  paymentApiKey: "sk_live_FAKE_FAKE_FAKE_1234567890",

  // Non-secret but useful config
  appName: "Tiny Vulnerable Lab",
  debug: true // VULN-ID: DEBUG-001 - Debug mode left enabled in production-style code
};
