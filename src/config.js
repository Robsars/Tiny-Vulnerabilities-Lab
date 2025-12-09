// src/config.js
module.exports = {
  // VULN-ID: SECRET-002
  // TYPE: Hard-coded application secret (CWE-798)
  jwtSecret: "super-secret-dev-key-123456",

  // VULN-ID: SECRET-003
  // TYPE: Hard-coded API-style key (CWE-798)
  paymentApiKey: "sk_live_FAKE_FAKE_FAKE_1234567890",

  appName: "Tiny Vulnerable Lab v2",
  debug: true // VULN-ID: DEBUG-001
};
