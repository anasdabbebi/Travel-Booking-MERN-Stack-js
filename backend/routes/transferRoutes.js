const express = require("express");
const router = express.Router();
const {
  getTransfers,
  createTransfer,
  updateTransfer,
  deleteTransfer,
} = require("../controllers/transferController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router
  .route("/")
  .get(getTransfers)
  .post(protect, authorizeRoles("admin"), createTransfer);

router
  .route("/:id")
  .put(protect, authorizeRoles("admin"), updateTransfer)
  .delete(protect, authorizeRoles("admin"), deleteTransfer);

module.exports = router;
