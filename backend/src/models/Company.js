// A group company (subsidiary)
const mongoose = require("mongoose");
const localized = require("./localized");

const statSchema = new mongoose.Schema({ value: String, label: localized() }, { _id: false });

const projectSchema = new mongoose.Schema(
  {
    slug: String,
    name: localized(),
    tag: localized(),
    short: localized(),
    image: String,
    imageFit: { type: String, enum: ["cover", "contain"], default: "cover" },
    imageBg: String,
  },
  { _id: false }
);

const companySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    order: { type: Number, default: 0 },
    name: localized(true),
    sector: localized(),
    location: localized(),
    markets: localized(),
    tagline: localized(),
    summary: localized(),
    stats: [statSchema],
    website: { label: String, url: String },
    logo: String,
    image: String,
    imagePosition: { type: String, default: "50% 50%" },
    statement: { label: localized(), text: localized() }, // vision / goal
    projects: [projectSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Company", companySchema);
