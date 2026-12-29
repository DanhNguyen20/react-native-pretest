const router = require("express").Router();
const c = require("../controllers/productionLogController");
const { protectApi, apiRoles } = require("../middleware/auth");
router.use(protectApi);
router.get("/", c.list);
router.post("/", apiRoles("admin", "planner", "supervisor", "operator"), c.create);
router.delete("/:id", apiRoles("admin", "supervisor"), c.remove);
module.exports = router;
