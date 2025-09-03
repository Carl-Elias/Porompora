/**
 * Search Controller
 * Handles requests for searching users and potential family members
 */
const User = require("../models/User");
const Profile = require("../models/Profile");

class SearchController {
  /**
   * Search users by name or email
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async searchUsers(req, res, next) {
    try {
      const { query, page = 1, limit = 10 } = req.query;

      if (!query || query.length < 2) {
        return res.status(400).json({
          success: false,
          message: "Search query must be at least 2 characters long",
        });
      }

      // Skip value for pagination
      const skip = (page - 1) * limit;

      // Find users by username, email, or profile name
      const usersByUsername = await User.find({
        username: { $regex: query, $options: "i" },
      }).select("username email");

      // Get user IDs from username search
      const userIds = usersByUsername.map((user) => user._id);

      // Find profiles by name and exclude already found users
      const profilesByName = await Profile.find({
        $or: [
          { firstName: { $regex: query, $options: "i" } },
          { lastName: { $regex: query, $options: "i" } },
          { middleName: { $regex: query, $options: "i" } },
        ],
        user: { $nin: userIds },
      }).populate("user", "username email");

      // Combine and format results
      const results = [
        // Format users from username search
        ...usersByUsername.map((user) => ({
          userId: user._id,
          username: user.username,
          email: user.email,
          profile: null,
        })),

        // Format users from profile name search
        ...profilesByName.map((profile) => ({
          userId: profile.user._id,
          username: profile.user.username,
          email: profile.user.email,
          profile: {
            firstName: profile.firstName,
            lastName: profile.lastName,
            middleName: profile.middleName,
          },
        })),
      ];

      // Paginate results
      const paginatedResults = results.slice(skip, skip + parseInt(limit));

      res.status(200).json({
        success: true,
        count: results.length,
        page: parseInt(page),
        limit: parseInt(limit),
        data: paginatedResults,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Search for potential family members based on common last names
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async searchPotentialFamily(req, res, next) {
    try {
      const userId = req.user.id; // From auth middleware
      const { page = 1, limit = 10 } = req.query;

      // Skip value for pagination
      const skip = (page - 1) * limit;

      // Get user's profile
      const userProfile = await Profile.findOne({ user: userId });

      if (!userProfile || !userProfile.lastName) {
        return res.status(400).json({
          success: false,
          message: "User profile or last name not found",
        });
      }

      // Find profiles with the same last name
      const potentialFamilyProfiles = await Profile.find({
        lastName: userProfile.lastName,
        user: { $ne: userId }, // Exclude the current user
      })
        .populate("user", "username email")
        .skip(skip)
        .limit(parseInt(limit));

      // Format results
      const results = potentialFamilyProfiles.map((profile) => ({
        userId: profile.user._id,
        username: profile.user.username,
        email: profile.user.email,
        profile: {
          firstName: profile.firstName,
          lastName: profile.lastName,
          middleName: profile.middleName,
          birthDate: profile.birthDate,
          gender: profile.gender,
        },
      }));

      // Count total potential family members
      const total = await Profile.countDocuments({
        lastName: userProfile.lastName,
        user: { $ne: userId },
      });

      res.status(200).json({
        success: true,
        count: total,
        page: parseInt(page),
        limit: parseInt(limit),
        data: results,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Search for users by location
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async searchByLocation(req, res, next) {
    try {
      const { location, page = 1, limit = 10 } = req.query;

      if (!location) {
        return res.status(400).json({
          success: false,
          message: "Location is required",
        });
      }

      // Skip value for pagination
      const skip = (page - 1) * limit;

      // Find profiles by location
      const profilesByLocation = await Profile.find({
        $or: [
          { "contact.location": { $regex: location, $options: "i" } },
          { "contact.address": { $regex: location, $options: "i" } },
          { "contact.city": { $regex: location, $options: "i" } },
          { "contact.country": { $regex: location, $options: "i" } },
        ],
      })
        .populate("user", "username email")
        .skip(skip)
        .limit(parseInt(limit));

      // Format results
      const results = profilesByLocation.map((profile) => ({
        userId: profile.user._id,
        username: profile.user.username,
        email: profile.user.email,
        profile: {
          firstName: profile.firstName,
          lastName: profile.lastName,
          location:
            profile.contact.location ||
            profile.contact.city ||
            profile.contact.country,
        },
      }));

      // Count total profiles matching location
      const total = await Profile.countDocuments({
        $or: [
          { "contact.location": { $regex: location, $options: "i" } },
          { "contact.address": { $regex: location, $options: "i" } },
          { "contact.city": { $regex: location, $options: "i" } },
          { "contact.country": { $regex: location, $options: "i" } },
        ],
      });

      res.status(200).json({
        success: true,
        count: total,
        page: parseInt(page),
        limit: parseInt(limit),
        data: results,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new SearchController();
