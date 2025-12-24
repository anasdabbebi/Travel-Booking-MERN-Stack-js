const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    address: { type: String },
    type: { type: String, required: true, lowercase: true }, // hotel/appartement/maison
    maxGuests: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true },
    currency: { type: String, default: "TND" },
    availableFrom: { type: Date },
    availableTo: { type: Date },
    imageUrl: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hotel", hotelSchema);
