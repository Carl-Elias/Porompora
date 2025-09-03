/**
 * Authentication Routes
 * Handles user registration, login, and authentication
 */
const express = require("express");
const router = express.Router();
const { authenticateToken } = require("../middlewares/authMiddleware");
const AuthController = require("../controllers/AuthController");

// Route mappings
router.post("/register", AuthController.register);
router.post("/login", AuthController.login);
router.get("/me", authenticateToken, AuthController.getMe);
router.post("/logout", AuthController.logout);
router.post("/forgotpassword", AuthController.forgotPassword);
router.put("/resetpassword/:resetToken", AuthController.resetPassword);

module.exports = router;
