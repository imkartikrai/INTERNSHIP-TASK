const Order = require("../models/Order");

exports.createOrder = async (req, res) => {
  res.json(await Order.create(req.body));
};

exports.getUserOrders = async (req, res) => {
  res.json(await Order.find({ userId: req.params.userId }));
};

exports.getOrder = async (req, res) => {
  res.json(await Order.findById(req.params.id));
};
