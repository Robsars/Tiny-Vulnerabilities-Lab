# Tiny Vulnerable Lab (Node.js)

> **Intentionally insecure example project for testing static security scanners. Do NOT deploy to production.**

This repository is a small, deliberately vulnerable Node.js/Express app plus a pretty dashboard.  
It exists **only** so you can test tools that scan GitHub repositories for security issues.

---

## ⚠️ What This Repo Contains

The code includes **intentionally vulnerable patterns** such as:

- `SQLI-001` – String-concatenated SQL query with user input (SQL Injection)
- `SECRET-001` – Hard-coded credentials and API-style secrets
- `XSS-001` – Reflected XSS via unsanitized user input in HTML output
- `CMDI-001` – Command injection via `child_process.exec` with user input
- `DEBUG-001` – Insecure configuration (debug flags, permissive settings)

Each vulnerable spot is labeled with a `VULN-ID`, `TYPE`, and optional CWE reference in comments,
so you can compare your scanner’s output against **ground truth**.

---

## 🧩 Tech Stack

- Node.js + Express
- Static HTML/CSS dashboard with **dark pastel gradients** for:
  - Background
  - Info cards
  - Buttons

The dashboard is purely cosmetic, but it makes the repo feel like a real project.

---

## 🧪 Using This Repo

1. Clone it to GitHub or locally:
   ```bash
   git clone <your-fork-url> tiny-vuln-lab
   cd tiny-vuln-lab
   ```

2. Install dependencies and run (for manual poke-around):
   ```bash
   npm install
   npm start
   ```

3. Point your **security scanner** at the repo:
   - Local path: `./tiny-vuln-lab`
   - GitHub URL: the URL of your fork

4. Compare your scanner’s findings to the labeled vulnerabilities in the source:
   - Look for comments like:
     ```js
     // VULN-ID: SQLI-001
     // TYPE: SQL Injection (CWE-89)
     ```

---

## 🧾 Vulnerability Map (Summary)

| File                      | VULN-ID    | Type                        |
|---------------------------|------------|-----------------------------|
| `src/routes/sql_injection.js` | SQLI-001   | SQL Injection (CWE-89)      |
| `src/routes/sql_injection.js` | SECRET-001 | Hard-coded DB credentials   |
| `src/routes/xss.js`           | XSS-001    | Reflected XSS (CWE-79)      |
| `src/routes/command_injection.js` | CMDI-001 | Command Injection (CWE-78) |
| `src/config.js`               | SECRET-002 | Hard-coded app secrets      |
| `src/server.js`               | DEBUG-001  | Insecure debug-style logging/config |

This is intentionally small and easy to understand so you can grow it over time.

---

## 🚫 Important Disclaimer

This project is **for educational and testing purposes only**:

- Do **not** expose it to the public internet.
- Do **not** use any of the patterns here in real applications.
- Do **not** paste real secrets into this repo.

Use it as a sandbox to verify that your security tooling can **see** and **label** common mistakes.

---

Happy breaking (responsibly). 🛡️


> **Update:** The SQL injection route now simulates a DB response so you **do not** need a real MySQL server running. Vulnerable patterns remain for scanners.
