// Express 5 sends errors from async handlers here automatically.
// (Error middleware must have 4 parameters, even if "next" is unused.)
function errorHandler(err, req, res, next) {
  // Mongoose validation failed -> 400 with which fields are wrong
  if (err.name === "ValidationError") {
    const errors = {};
    for (const [field, detail] of Object.entries(err.errors)) {
      errors[field] = detail.kind; // e.g. "required", "minlength", "enum"
    }
    return res.status(400).json({ ok: false, errors });
  }

  // Bad JSON in the request body
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ ok: false, error: "invalid_json" });
  }

  console.error(err);
  res.status(500).json({ ok: false, error: "server_error" });
}

module.exports = errorHandler;
