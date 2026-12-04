// Runs when no route matched
function notFound(req, res) {
  res.status(404).json({ ok: false, error: "not_found" });
}

module.exports = notFound;
