// A text field that exists in two languages: { en: "...", ar: "..." }
const mongoose = require("mongoose");

const localized = (required = false) =>
  new mongoose.Schema(
    {
      en: { type: String, trim: true, required, default: "" },
      ar: { type: String, trim: true, required, default: "" },
    },
    { _id: false }
  );

module.exports = localized;
