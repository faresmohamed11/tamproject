// Vercel serverless function: every /api/* request lands here (see vercel.json).
// It reuses the same Express app as `npm start`; only the MongoDB connection
// is opened here (once, then reused), because there is no server.listen() on Vercel.
const app = require("../backend/src/app");
const connectDB = require("../backend/src/config/db");

module.exports = async (req, res) => {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ ok: false, error: "Server is not configured (JWT_SECRET)" }));
  }
  try {
    await connectDB();
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    res.statusCode = 503;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ ok: false, error: "Database unavailable" }));
  }
  return app(req, res);
};
