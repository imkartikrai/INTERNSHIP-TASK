const Listing = require("../models/Listing");

exports.getAll = async (req, res) => {
  let filters = {};

  if (req.query.location) filters.location = req.query.location;

  if (req.query.price) {
    const [min, max] = req.query.price.split("-");
    filters.price = { $gte: min, $lte: max };
  }

  let q = Listing.find(filters).populate("category sellerId");

  if (req.query.sort === "latest") q.sort({ createdAt: -1 });
  if (req.query.sort === "price_low") q.sort({ price: 1 });
  if (req.query.sort === "price_high") q.sort({ price: -1 });

  res.json(await q);
};

exports.getOne = async (req, res) => {
  res.json(await Listing.findById(req.params.id).populate("category sellerId"));
};

exports.create = async (req, res) => {
  const listing = await Listing.create({ ...req.body, sellerId: req.user.id });
  res.json(listing);
};

exports.update = async (req, res) => {
  res.json(await Listing.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};

exports.delete = async (req, res) => {
  await Listing.findByIdAndDelete(req.params.id);
  res.json({ message: "Listing removed" });
};
