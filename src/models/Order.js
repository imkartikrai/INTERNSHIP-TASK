const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    listingId: { type: mongoose.Schema.Types.ObjectId, ref: "Listing" },
    amount: Number,
    status: String,
    paymentStatus: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
