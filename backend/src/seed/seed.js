// Loads the website content into MongoDB and creates the admin user.
// Run:  npm run seed
// Safe to run again: content is replaced, the admin password is updated.
require("dotenv").config({ quiet: true });

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Company = require("../models/Company");
const Leader = require("../models/Leader");
const Partner = require("../models/Partner");
const Sector = require("../models/Sector");
const Admin = require("../models/Admin");
const Article = require("../models/Article");
const Album = require("../models/Album");
const data = require("./data");
const extra = require("./articles");

async function seed() {
  await connectDB();

  // 1) Content: delete old documents, insert fresh ones
  for (const [Model, items] of [
    [Company, data.companies],
    [Leader, data.leaders],
    [Partner, data.partners],
    [Sector, data.sectors],
    [Article, extra.articles],
    [Album, extra.albums],
  ]) {
    await Model.deleteMany({});
    await Model.insertMany(items);
    console.log(`✔ ${Model.modelName}: ${items.length}`);
  }

  // 2) Admin user from .env
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.warn("! ADMIN_EMAIL / ADMIN_PASSWORD not set in .env — admin user skipped");
  } else if (ADMIN_PASSWORD.length < 8) {
    console.warn("! ADMIN_PASSWORD must be at least 8 characters — admin user skipped");
  } else {
    const passwordHash = await Admin.hashPassword(ADMIN_PASSWORD);
    await Admin.findOneAndUpdate(
      { email: ADMIN_EMAIL.toLowerCase() },
      { email: ADMIN_EMAIL, passwordHash },
      { upsert: true }
    );
    console.log(`✔ Admin: ${ADMIN_EMAIL}`);
  }

  await mongoose.disconnect();
}

seed().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect();
  process.exit(1);
});
