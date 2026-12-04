// A group leader and their message (chairman, managing director, ...)
const mongoose = require("mongoose");
const localized = require("./localized");

const leaderSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    order: { type: Number, default: 0 },
    name: localized(true),
    role: localized(),
    title: localized(), // e.g. "Chairman's message"
    photo: String,
    excerpt: localized(),
    quote: localized(),
    message: {
      en: [String], // one string per paragraph
      ar: [String],
    },
    link: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Leader", leaderSchema);
