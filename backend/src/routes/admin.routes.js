const { Router } = require("express");
const requireAuth = require("../middleware/requireAuth");
const admin = require("../controllers/admin.controller");

const router = Router();

// Every route below needs a logged-in admin
router.use(requireAuth);

router.get("/stats", admin.stats);
router.get("/inquiries", admin.listInquiries);
router.patch("/inquiries/:id", admin.updateInquiry);
router.delete("/inquiries/:id", admin.deleteInquiry);

module.exports = router;
