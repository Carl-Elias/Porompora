/**
 * Tree Routes
 * Handles routes related to family tree visualization
 */
const express = require("express");
const router = express.Router();
const TreeController = require("../controllers/TreeController");
const { authenticateToken } = require("../middlewares/authMiddleware");

// All routes require authentication
router.use(authenticateToken);

// Get the family tree for the current user
router.get("/me", TreeController.getUserFamilyTree);

// Get the family tree for a specific user
router.get("/user/:userId", TreeController.getSpecificUserFamilyTree);

// Get common ancestors between two users
router.get(
  "/common-ancestors/:userId1/:userId2",
  TreeController.getCommonAncestors
);

module.exports = router;
