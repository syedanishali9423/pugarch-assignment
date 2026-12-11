const router = require("express").Router();
const c = require("../controllers/employeeController");
const validate = require("../middleware/validateEmployee"); const auth = require("../middleware/auth");
router.get("/", c.getAll);
router.get("/:id", c.getOne);
router.post("/", auth, validate, c.create);
router.put("/:id", auth, validate, c.update);
router.delete("/:id", auth, c.remove);
module.exports = router;
