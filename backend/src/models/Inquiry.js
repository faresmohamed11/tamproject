// The shape of one contact-form inquiry in MongoDB (collection: "inquiries")
const mongoose = require("mongoose");

const INQUIRY_TYPES = ["investment", "partnership", "companies", "careers", "media", "general"];

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
    company: { type: String, trim: true, maxlength: 120, default: "" },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 160,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    phone: { type: String, trim: true, maxlength: 30, default: "" },
    type: { type: String, required: true, enum: INQUIRY_TYPES },
    message: { type: String, required: true, trim: true, minlength: 10, maxlength: 2000 },
    status: { type: String, enum: ["new", "read", "replied"], default: "new" },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

module.exports = mongoose.model("Inquiry", inquirySchema);
