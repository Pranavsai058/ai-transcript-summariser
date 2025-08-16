const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const { generate } = require("../controllers/generateController");
const { share } = require("../controllers/shareController");

router.post("/generate", upload.single("file"), generate);
router.post("/share", express.json(), share);

module.exports = router;
