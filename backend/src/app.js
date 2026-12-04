// The Express app: middleware + routes. No server.listen() here,
// so the app can be imported in tests later without opening a port.
const path = require("node:path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const contactRoutes = require("./routes/contact.routes");
const contentRoutes = require("./routes/content.routes");
const authRoutes = require("./routes/auth.routes");
const adminRoutes = require("./routes/admin.routes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// On hosting (Render etc.) requests come through one proxy. This lets Express
// read the visitor's real IP, so the rate limits count each visitor separately.
app.set("trust proxy", 1);

// Security headers. The Content-Security-Policy says which outside sources the
// built Angular site may load: only Google Fonts, everything else from our own server.
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        "default-src": ["'self'"],
        "style-src": ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        "font-src": ["'self'", "https://fonts.gstatic.com", "data:"],
        "img-src": ["'self'", "data:"],
        "media-src": ["'self'"],
        "script-src": ["'self'"],
        "connect-src": ["'self'"],
      },
    },
  })
);
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:4200" }));
app.use(express.json({ limit: "20kb" })); // read JSON bodies

// Health check: open http://localhost:3000/api/health to test the API
app.get("/api/health", (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

app.use("/api/contact", contactRoutes); // public: contact form
app.use("/api/content", contentRoutes); // public: companies, leaders, partners, sectors
app.use("/api/auth", authRoutes); // admin login
app.use("/api/admin", adminRoutes); // admin only (needs token)

// In production, Express also serves the built Angular site (npm run build)
if (process.env.NODE_ENV === "production") {
  const webDir = path.join(__dirname, "..", "..", "frontend", "dist", "frontend", "browser");
  app.use(express.static(webDir, { maxAge: "7d", index: false }));
  // Any non-API URL -> Angular's index.html
  app.get("/{*splat}", (req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    res.sendFile(path.join(webDir, "index.html"));
  });
}

app.use(notFound);
app.use(errorHandler);

module.exports = app;
