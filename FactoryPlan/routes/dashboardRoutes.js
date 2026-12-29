const router = require("express").Router();
const c = require("../controllers/dashboardController");
const { protectApi } = require("../middleware/auth");
router.get("/", protectApi, c.summary);
module.exports = router;
