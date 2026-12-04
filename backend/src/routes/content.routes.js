const { Router } = require("express");
const { getContent } = require("../controllers/content.controller");

const router = Router();

router.get("/", getContent);

module.exports = router;
