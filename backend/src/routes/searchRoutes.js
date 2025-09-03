/**
 * Search Routes
 * Handles routes related to searching users and potential family members
 */
const express = require("express");
const router = express.Router();
const SearchController = require("../controllers/SearchController");
const { authenticateToken } = require("../middlewares/authMiddleware");

// All routes require authentication
router.use(authenticateToken);

// Search users by name or email
router.get("/users", SearchController.searchUsers);

// Search for potential family members based on common last names
router.get("/potential-family", SearchController.searchPotentialFamily);

// Search for users by location
router.get("/location", SearchController.searchByLocation);

module.exports = router;
