const mongoose = require("mongoose");

const flightSchema = new mongoose.Schema(
  {
    from: { type: String, required: true, trim: true },
    to: { type: String, required: true, trim: true },
    departureDate: { type: Date, required: true },
    returnDate: { type: Date },
    company: { type: String, required: true, trim: true },
    type: { type: String, default: "direct", lowercase: true },
    duration: { type: String },
    price: { type: Number, required: true },
    currency: { type: String, default: "TND" },
    imageUrl: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Flight", flightSchema);
