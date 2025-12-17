const Category = require("../models/Category");
const Listing = require("../models/Listing");

exports.getCategories = async (req, res) => {
  res.json(await Category.find());
};

exports.getListingsByCategory = async (req, res) => {
  res.json(await Listing.find({ category: req.params.id }));
};
