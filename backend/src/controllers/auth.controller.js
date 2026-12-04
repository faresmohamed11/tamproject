const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

// POST /api/auth/login  { email, password }  ->  { token, admin }
async function login(req, res) {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");

  // +passwordHash because the schema hides it by default
  const admin = await Admin.findOne({ email }).select("+passwordHash");

  // Same error for "no such user" and "wrong password",
  // so attackers can't find out which emails exist.
  if (!admin || !(await admin.checkPassword(password))) {
    return res.status(401).json({ ok: false, error: "invalid_credentials" });
  }

  const token = jwt.sign({ id: admin.id, email: admin.email }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "8h",
  });

  res.json({ ok: true, token, admin: { name: admin.name, email: admin.email } });
}

// GET /api/auth/me  -> who is logged in (used to check the token is still valid)
function me(req, res) {
  res.json({ ok: true, admin: { email: req.admin.email } });
}

module.exports = { login, me };
