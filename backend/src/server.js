// Entry point: load env vars, connect to MongoDB, then start the HTTP server.
require("dotenv").config({ quiet: true });

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 3000;

async function start() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    console.error("JWT_SECRET is missing or too short (min 32 chars). Check backend/.env");
    process.exit(1);
  }
  try {
    await connectDB();
  } catch (err) {
    console.error("Could not connect to MongoDB. Is the MongoDB service running?");
    console.error(err.message);
    process.exit(1);
  }
  app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`);
  });
}

start();
