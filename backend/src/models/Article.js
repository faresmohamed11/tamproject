// A long-form article (strategic direction, objectives, investment orientation...)
//
// The body is a list of "blocks", one per line of content:
//   { h: "Heading" }                    a heading
//   { p: "Paragraph" }                  a paragraph
//   { quote: "Text" }                   a highlighted quote
//   { ol: ["one", "two"] }              a numbered list
//   { cards: [["Title", "Text"], ...] } a grid of small cards (values, pillars)
const mongoose = require("mongoose");
const localized = require("./localized");

const articleSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    order: { type: Number, default: 0 },
    kind: localized(),
    title: localized(true),
    excerpt: localized(),
    lead: localized(),
    image: String,
    blocks: {
      en: [mongoose.Schema.Types.Mixed],
      ar: [mongoose.Schema.Types.Mixed],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Article", articleSchema);
