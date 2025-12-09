const crypto = require("crypto");

function hashPassword(password) {
  // VULN-ID: HASH-001
  return crypto.createHash("md5").update(password).digest("hex");
}

function generateToken() {
  // VULN-ID: RAND-001
  return Math.random().toString(36).slice(2);
}

module.exports = { hashPassword, generateToken };
