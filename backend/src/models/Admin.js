// Admin users who can log in to /admin
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const adminSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, default: "Admin" },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    // We NEVER store the real password, only a bcrypt hash of it.
    // select: false = not returned by queries unless we ask for it.
    passwordHash: { type: String, required: true, select: false },
  },
  { timestamps: true }
);

adminSchema.methods.checkPassword = function (password) {
  return bcrypt.compare(password, this.passwordHash);
};

adminSchema.statics.hashPassword = function (password) {
  return bcrypt.hash(password, 12);
};

module.exports = mongoose.model("Admin", adminSchema);
