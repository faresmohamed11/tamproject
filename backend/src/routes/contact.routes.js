const { Router } = require("express");
const rateLimit = require("express-rate-limit");
const { createInquiry } = require("../controllers/contact.controller");

const router = Router();

// Max 5 inquiries per IP every 15 minutes (stops spam)
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: { ok: false, error: "too_many_requests" },
});

router.post("/", contactLimiter, createInquiry);

module.exports = router;
