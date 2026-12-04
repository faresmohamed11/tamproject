// Protects admin routes: the request must carry a valid JWT
//   Authorization: Bearer <token>
const jwt = require("jsonwebtoken");

function requireAuth(req, res, next) {
  const header = req.get("Authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ ok: false, error: "unauthorized" });
  }

  try {
    // throws if the token was changed or has expired
    req.admin = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ ok: false, error: "unauthorized" });
  }
}

module.exports = requireAuth;
