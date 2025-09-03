/**
 * Authentication Controller
 * Handles user registration, login, and authentication
 */
const User = require("../models/User");
const crypto = require("crypto");

class AuthController {
  /**
   * Register a new user
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async register(req, res, next) {
    try {
      console.log("Registration request:", req.body);
      const { email, password, firstName, lastName, dateOfBirth, gender } =
        req.body;

      // Basic validation
      if (
        !email ||
        !password ||
        !firstName ||
        !lastName ||
        !dateOfBirth ||
        !gender
      ) {
        return res.status(400).json({
          success: false,
          message: "Please provide all required fields",
        });
      }

      // Check if user already exists
      console.log("Checking if email exists:", email);
      const userExists = await User.findOne({ email });
      console.log("User exists check result:", userExists);

      if (userExists) {
        return res.status(400).json({
          success: false,
          message: "User already exists with this email",
        });
      }

      // Normalize gender to lowercase
      const normalizedGender = gender.toLowerCase();

      // Create user
      const user = await User.create({
        email,
        password,
        firstName,
        lastName,
        dateOfBirth,
        gender: normalizedGender,
      });

      console.log("User created successfully:", user._id);

      // Return response with token
      sendTokenResponse(user, 201, res);
    } catch (error) {
      console.error("Registration error:", error);
      next(error);
    }
  }

  /**
   * Login user
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      // Validate email & password
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Please provide email and password",
        });
      }

      // Check for user
      const user = await User.findOne({ email }).select("+password");

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid credentials",
        });
      }

      // Check if password matches
      const isMatch = await user.matchPassword(password);

      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: "Invalid credentials",
        });
      }

      // Update last login
      user.lastLogin = Date.now();
      await user.save({ validateBeforeSave: false });

      // Generate token and send response
      sendTokenResponse(user, 200, res);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get current logged in user
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async getMe(req, res) {
    // User is already attached to req by the auth middleware
    const user = req.user;

    res.status(200).json({
      success: true,
      data: { user },
    });
  }

  /**
   * Log user out
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async logout(req, res) {
    // Clear the cookie
    res.cookie("token", "none", {
      expires: new Date(Date.now() + 10 * 1000), // Expires in 10 seconds
      httpOnly: true,
    });

    res.status(200).json({
      success: true,
      message: "User logged out successfully",
    });
  }

  /**
   * Forgot password
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async forgotPassword(req, res, next) {
    try {
      const user = await User.findOne({ email: req.body.email });

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "No user found with that email",
        });
      }

      // Get reset token
      const resetToken = user.getResetPasswordToken();

      // Save the user with the reset token and expiry
      await user.save({ validateBeforeSave: false });

      // In a real app, you would send an email with the reset link
      // For this demo, we'll just return the token
      res.status(200).json({
        success: true,
        message: "Password reset link sent to email",
        resetToken, // In production, you would NOT send this in the response
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Reset password
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async resetPassword(req, res, next) {
    try {
      // Get hashed token
      const resetPasswordToken = crypto
        .createHash("sha256")
        .update(req.params.resetToken)
        .digest("hex");

      // Find user by reset token and check if it's expired
      const user = await User.findOne({
        resetPasswordToken,
        resetPasswordExpire: { $gt: Date.now() },
      });

      if (!user) {
        return res.status(400).json({
          success: false,
          message: "Invalid token or token has expired",
        });
      }

      // Set new password
      user.password = req.body.password;
      user.resetPasswordToken = undefined;
      user.resetPasswordExpire = undefined;
      await user.save();

      // Return token
      sendTokenResponse(user, 200, res);
    } catch (error) {
      next(error);
    }
  }
}

/**
 * Helper function to send token response
 * @param {Object} user - User model instance
 * @param {Number} statusCode - HTTP status code
 * @param {Object} res - Express response object
 */
const sendTokenResponse = (user, statusCode, res) => {
  // Create token
  const token = user.getSignedJwtToken();

  // Set cookie options
  const options = {
    expires: new Date(
      Date.now() + process.env.JWT_COOKIE_EXPIRE * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
  };

  // Use secure flag in production
  if (process.env.NODE_ENV === "production") {
    options.secure = true;
  }

  // Omit password from response
  const userResponse = {
    _id: user._id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    gender: user.gender,
    role: user.role,
  };

  // Send response with cookie
  res.status(statusCode).cookie("token", token, options).json({
    success: true,
    token,
    user: userResponse,
  });
};

module.exports = new AuthController();
