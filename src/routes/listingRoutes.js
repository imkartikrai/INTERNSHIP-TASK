const router = require("express").Router();
const listingCtrl = require("../controllers/listingController");
const auth = require("../middleware/auth");

router.get("/", listingCtrl.getAll);
router.get("/:id", listingCtrl.getOne);
router.post("/", auth, listingCtrl.create);
router.put("/:id", auth, listingCtrl.update);
router.delete("/:id", auth, listingCtrl.delete);

module.exports = router;
