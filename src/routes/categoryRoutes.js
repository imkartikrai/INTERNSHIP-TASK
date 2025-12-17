const router = require("express").Router();
const categoryCtrl = require("../controllers/categoryController");

router.get("/", categoryCtrl.getCategories);
router.get("/:id/listings", categoryCtrl.getListingsByCategory);

module.exports = router;
