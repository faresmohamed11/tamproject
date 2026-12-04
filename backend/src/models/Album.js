// A photo / video album for the gallery
const mongoose = require("mongoose");
const localized = require("./localized");

const itemSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["image", "video"], default: "image" },
    src: { type: String, required: true },
    poster: String, // video only
    caption: localized(),
  },
  { _id: false }
);

const albumSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    order: { type: Number, default: 0 },
    title: localized(true),
    text: localized(),
    cover: String,
    items: [itemSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Album", albumSchema);
