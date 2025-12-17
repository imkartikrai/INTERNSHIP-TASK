const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    price: Number,
    location: String,
    images: [String],
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    rating: Number
  },
  { timestamps: true }
);

module.exports = mongoose.model("Listing", listingSchema);
