const { Router } = require("express");
const rateLimit = require("express-rate-limit");
const { login, me } = require("../controllers/auth.controller");
const requireAuth = require("../middleware/requireAuth");

const router = Router();

// Max 10 login attempts per IP every 15 minutes (stops password guessing)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { ok: false, error: "too_many_requests" },
});

router.post("/login", loginLimiter, login);
router.get("/me", requireAuth, me);

module.exports = router;
