// Controllers hold the logic for each route.
const Inquiry = require("../models/Inquiry");

// POST /api/contact
async function createInquiry(req, res) {
  const body = req.body || {};

  // Honeypot: real people never fill this hidden field, bots do.
  // We pretend it worked so the bot doesn't retry.
  if (body.website) {
    return res.status(201).json({ ok: true });
  }

  // Only take the fields we expect (never save req.body directly)
  const { name, company, email, phone, type, message } = body;
  await Inquiry.create({ name, company, email, phone, type, message });

  res.status(201).json({ ok: true });
}

module.exports = { createInquiry };
