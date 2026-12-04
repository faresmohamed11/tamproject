// A business sector the group works in
const mongoose = require("mongoose");
const localized = require("./localized");

const sectorSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    order: { type: Number, default: 0 },
    icon: String, // name of an icon drawn by the frontend
    name: localized(true),
    text: localized(),
    company: { type: String, default: "" }, // slug of the company in this sector, if any
  },
  { timestamps: true }
);

module.exports = mongoose.model("Sector", sectorSchema);
