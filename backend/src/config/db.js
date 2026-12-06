const mongoose = require("mongoose");

// One shared connection. On Vercel each request may run in a fresh function,
// but a "warm" function is reused: keeping the promise here means we connect
// once and every later request reuses the same connection.
let connecting = null;

function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    return Promise.reject(new Error("MONGO_URI is missing. Copy .env.example to .env and fill it in."));
  }

  if (!connecting) {
    connecting = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 10000 })
      .then((conn) => {
        console.log(`MongoDB connected: ${conn.connection.name}`);
        return conn;
      })
      .catch((err) => {
        connecting = null; // let the next request try again
        throw err;
      });
  }
  return connecting;
}

module.exports = connectDB;
