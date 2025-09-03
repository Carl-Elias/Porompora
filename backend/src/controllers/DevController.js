/**
 * Development Controller
 * Provides utilities for development and testing
 * THIS CONTROLLER SHOULD BE REMOVED IN PRODUCTION
 */

const User = require("../models/User");

class DevController {
  /**
   * Clear all users from the database (for testing)
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async clearUsers(req, res) {
    try {
      // Only allow in development environment
      if (process.env.NODE_ENV !== "development") {
        return res.status(403).json({
          success: false,
          message: "This endpoint is only available in development",
        });
      }

      // Delete all users
      await User.deleteMany({});

      res.status(200).json({
        success: true,
        message: "All users have been deleted from the database",
      });
    } catch (error) {
      console.error("Error clearing users:", error);
      res.status(500).json({
        success: false,
        message: "Failed to clear users",
        error: error.message,
      });
    }
  }

  /**
   * List all users in the database (for testing)
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async listUsers(req, res) {
    try {
      // Only allow in development environment
      if (process.env.NODE_ENV !== "development") {
        return res.status(403).json({
          success: false,
          message: "This endpoint is only available in development",
        });
      }

      // Get all users (without password)
      const users = await User.find().select("-password");

      res.status(200).json({
        success: true,
        count: users.length,
        data: users,
      });
    } catch (error) {
      console.error("Error listing users:", error);
      res.status(500).json({
        success: false,
        message: "Failed to list users",
        error: error.message,
      });
    }
  }
}

module.exports = new DevController();
