/**
 * Profile Routes
 * Handles user profile operations
 */
const express = require("express");
const router = express.Router();
const { authenticateToken } = require("../middlewares/authMiddleware");
const ProfileController = require("../controllers/ProfileController");

// Protect all routes
router.use(authenticateToken);

// Route mappings
router.get("/me", ProfileController.getCurrentProfile);
router.put("/me", ProfileController.updateProfile);
router.get("/user/:userId", ProfileController.getProfileById);
router.post("/me/photo", ProfileController.uploadProfilePhoto);
router.get("/me/family", ProfileController.getFamilyInfo);
router.delete("/me", ProfileController.deleteProfile);

module.exports = router;
