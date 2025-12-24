// backend/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

// Import des routes
const flightRoutes = require("./routes/flightRoutes");
const hotelRoutes = require("./routes/hotelRoutes");
const transferRoutes = require("./routes/transferRoutes");
const authRoutes = require("./routes/authRoutes"); // si tu l’as

const app = express();

// Middlewares globaux
app.use(cors());
app.use(express.json());

// Routes API
app.use("/api/flights", flightRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/transfers", transferRoutes);
app.use("/api/auth", authRoutes);

// Route de test
app.get("/", (req, res) => {
  res.send("API Travel Booking en ligne");
});

// Connexion MongoDB
const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI manquant dans .env");
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connecté");
    app.listen(PORT, () => {
      console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Erreur connexion MongoDB :", err);
    process.exit(1);
  });
