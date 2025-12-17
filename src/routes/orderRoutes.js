const router = require("express").Router();
const orderCtrl = require("../controllers/orderController");

router.post("/", orderCtrl.createOrder);
router.get("/:userId", orderCtrl.getUserOrders);
router.get("/details/:id", orderCtrl.getOrder);

module.exports = router;
