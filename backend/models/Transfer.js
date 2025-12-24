const mongoose = require("mongoose");

const transferSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    from: { type: String },
    to: { type: String },
    date: { type: Date },
    time: { type: String }, // "10:00"
    size: { type: String, lowercase: true }, // petit/grand/van
    seats: { type: Number, required: true, min: 1 },
    type: { type: String, default: "prive", lowercase: true }, // prive/partage
    price: { type: Number, required: true },
    currency: { type: String, default: "TND" },
    imageUrl: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transfer", transferSchema);
