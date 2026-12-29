const router = require("express").Router();
const c = require("../controllers/authController");
const { protectApi } = require("../middleware/auth");
router.post("/register", c.register);
router.post("/login", c.login);
router.get("/me", protectApi, c.me);
module.exports = router;
