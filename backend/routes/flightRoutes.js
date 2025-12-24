const express = require("express");
const router = express.Router();
const {
  getFlights,
  createFlight,
  updateFlight,
  deleteFlight,
} = require("../controllers/flightController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router
  .route("/")
  .get(getFlights)
  .post(protect, authorizeRoles("admin"), createFlight);

router
  .route("/:id")
  .put(protect, authorizeRoles("admin"), updateFlight)
  .delete(protect, authorizeRoles("admin"), deleteFlight);

module.exports = router;
