/**
 * Development routes
 * Routes for development and testing purposes only
 * THIS FILE SHOULD NOT BE USED IN PRODUCTION
 */

const express = require("express");
const router = express.Router();
const devController = require("../controllers/DevController");

// Clear all users (development only)
router.delete("/clear-users", devController.clearUsers);

// List all users (development only)
router.get("/users", devController.listUsers);

module.exports = router;
