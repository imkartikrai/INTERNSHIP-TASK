const router = require("express").Router();
const userCtrl = require("../controllers/userController");

router.post("/register", userCtrl.register);
router.post("/login", userCtrl.login);
router.get("/:id", userCtrl.getUser);
router.put("/:id", userCtrl.updateUser);

module.exports = router;
