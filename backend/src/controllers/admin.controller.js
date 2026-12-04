// Admin: manage contact-form inquiries
const mongoose = require("mongoose");
const Inquiry = require("../models/Inquiry");

const STATUSES = ["new", "read", "replied"];

// Escape text so it can be used safely inside a RegExp search
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET /api/admin/inquiries?status=new&type=investment&q=ahmed&page=1&limit=20
async function listInquiries(req, res) {
  const { status, type, q } = req.query;
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));

  const filter = {};
  if (STATUSES.includes(status)) filter.status = status;
  if (typeof type === "string" && type) filter.type = type;
  if (typeof q === "string" && q.trim()) {
    const rx = new RegExp(escapeRegex(q.trim().slice(0, 100)), "i");
    filter.$or = [{ name: rx }, { email: rx }, { company: rx }, { message: rx }];
  }

  // Run both queries at the same time
  const [items, total] = await Promise.all([
    Inquiry.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Inquiry.countDocuments(filter),
  ]);

  res.json({ ok: true, items, total, page, pages: Math.max(1, Math.ceil(total / limit)) });
}

// GET /api/admin/stats -> counts for the dashboard cards
async function stats(req, res) {
  const [byStatus, byType, total] = await Promise.all([
    Inquiry.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Inquiry.aggregate([{ $group: { _id: "$type", count: { $sum: 1 } } }]),
    Inquiry.countDocuments(),
  ]);

  const toObject = (rows) => Object.fromEntries(rows.map((r) => [r._id, r.count]));
  res.json({ ok: true, total, byStatus: toObject(byStatus), byType: toObject(byType) });
}

// PATCH /api/admin/inquiries/:id  { status }
async function updateInquiry(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ ok: false, error: "not_found" });
  }
  const { status } = req.body || {};
  if (!STATUSES.includes(status)) {
    return res.status(400).json({ ok: false, errors: { status: "enum" } });
  }

  const item = await Inquiry.findByIdAndUpdate(req.params.id, { status }, { returnDocument: "after" }).lean();
  if (!item) return res.status(404).json({ ok: false, error: "not_found" });
  res.json({ ok: true, item });
}

// DELETE /api/admin/inquiries/:id
async function deleteInquiry(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ ok: false, error: "not_found" });
  }
  const item = await Inquiry.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ ok: false, error: "not_found" });
  res.json({ ok: true });
}

module.exports = { listInquiries, stats, updateInquiry, deleteInquiry };
