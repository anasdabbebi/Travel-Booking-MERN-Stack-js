const express = require("express");
const router = express.Router();
const {
  getHotels,
  createHotel,
  updateHotel,
  deleteHotel,
} = require("../controllers/hotelController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router
  .route("/")
  .get(getHotels)
  .post(protect, authorizeRoles("admin"), createHotel);

router
  .route("/:id")
  .put(protect, authorizeRoles("admin"), updateHotel)
  .delete(protect, authorizeRoles("admin"), deleteHotel);

module.exports = router;
