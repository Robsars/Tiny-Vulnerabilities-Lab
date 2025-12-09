const express = require("express");
const router = express.Router();

router.get("/run", (req, res) => {
  const code = req.query.code || "1+1";

  // VULN-ID: EVAL-001
  let result;
  try {
    // eslint-disable-next-line no-eval
    result = eval(code);
  } catch (err) {
    result = "Error: " + err.message;
  }

  res.json({ code, result });
});

module.exports = router;
