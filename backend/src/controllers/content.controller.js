// Public website content (companies, leaders, partners, sectors, articles, albums)
const Company = require("../models/Company");
const Leader = require("../models/Leader");
const Partner = require("../models/Partner");
const Sector = require("../models/Sector");
const Article = require("../models/Article");
const Album = require("../models/Album");

// GET /api/content -> everything the home page needs, in one request
async function getContent(req, res) {
  const hide = "-__v -createdAt -updatedAt";
  const [companies, leaders, partners, sectors, articles, albums] = await Promise.all([
    Company.find().sort("order").select(hide).lean(),
    Leader.find().sort("order").select(hide).lean(),
    Partner.find().sort("order").select(hide).lean(),
    Sector.find().sort("order").select(hide).lean(),
    Article.find().sort("order").select(hide).lean(),
    Album.find().sort("order").select(hide).lean(),
  ]);

  // browsers may cache this for 5 minutes
  res.set("Cache-Control", "public, max-age=300");
  res.json({ ok: true, companies, leaders, partners, sectors, articles, albums });
}

module.exports = { getContent };
