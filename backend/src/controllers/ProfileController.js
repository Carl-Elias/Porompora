/**
 * Profile Controller
 * Handles user profile operations
 */

const Profile = require("../models/Profile");
const User = require("../models/User");

class ProfileController {
  /**
   * Get the current user's profile
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async getCurrentProfile(req, res, next) {
    try {
      // Get user from auth middleware
      const userId = req.user.id;

      // Find profile by user ID and populate user data
      let profile = await Profile.findOne({ user: userId }).populate(
        "user",
        "firstName lastName email dateOfBirth gender"
      );

      // If no profile exists, create a default one
      if (!profile) {
        const user = await User.findById(userId);

        if (!user) {
          return res.status(404).json({
            success: false,
            message: "User not found",
          });
        }

        profile = await Profile.create({
          user: userId,
          bio: `Hi, I'm ${user.firstName} ${user.lastName}!`,
        });

        // Populate user data after creation
        profile = await Profile.findById(profile._id).populate(
          "user",
          "firstName lastName email dateOfBirth gender"
        );
      }

      res.status(200).json({
        success: true,
        data: profile,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get a user's profile by ID
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async getProfileById(req, res, next) {
    try {
      const profile = await Profile.findOne({
        user: req.params.userId,
      }).populate("user", "firstName lastName email dateOfBirth gender");

      if (!profile) {
        return res.status(404).json({
          success: false,
          message: "Profile not found",
        });
      }

      res.status(200).json({
        success: true,
        data: profile,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update the current user's profile
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async updateProfile(req, res, next) {
    try {
      const userId = req.user.id;

      // Find profile by user ID
      let profile = await Profile.findOne({ user: userId });

      if (!profile) {
        return res.status(404).json({
          success: false,
          message: "Profile not found",
        });
      }

      // Fields to update
      const {
        bio,
        birthPlace,
        currentResidence,
        contactInfo,
        privacySettings,
        lifeEvents,
      } = req.body;

      // Update profile
      if (bio !== undefined) profile.bio = bio;
      if (birthPlace !== undefined) profile.birthPlace = birthPlace;
      if (currentResidence !== undefined)
        profile.currentResidence = currentResidence;
      if (contactInfo) {
        if (contactInfo.phone !== undefined)
          profile.contactInfo.phone = contactInfo.phone;
        if (contactInfo.email !== undefined)
          profile.contactInfo.email = contactInfo.email;
        if (contactInfo.socialMedia !== undefined)
          profile.contactInfo.socialMedia = contactInfo.socialMedia;
      }
      if (privacySettings) {
        if (privacySettings.profileVisibility !== undefined)
          profile.privacySettings.profileVisibility =
            privacySettings.profileVisibility;
        if (privacySettings.contactInfoVisibility !== undefined)
          profile.privacySettings.contactInfoVisibility =
            privacySettings.contactInfoVisibility;
        if (privacySettings.birthDateVisibility !== undefined)
          profile.privacySettings.birthDateVisibility =
            privacySettings.birthDateVisibility;
      }
      if (lifeEvents) profile.lifeEvents = lifeEvents;

      // Save changes
      await profile.save();

      res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        data: profile,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Upload a profile photo
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async uploadProfilePhoto(req, res, next) {
    try {
      // Get the Base64 encoded photo from the request body
      const { photo, fileName } = req.body;

      if (!photo) {
        return res.status(400).json({
          success: false,
          message: "Please provide a photo",
        });
      }

      const userId = req.user.id;
      const profile = await Profile.findOne({ user: userId });

      if (!profile) {
        return res.status(404).json({
          success: false,
          message: "Profile not found",
        });
      }

      // Store the Base64 string directly in the profile
      // In a production environment, you would likely:
      // 1. Decode the Base64 string
      // 2. Save to a file or cloud storage
      // 3. Store the URL in the database
      // Update profile with photo Base64 data
      profile.profilePhoto = photo;
      await profile.save();

      res.status(200).json({
        success: true,
        message: "Photo uploaded successfully",
        data: {
          profilePhoto: photo,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get family information
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async getFamilyInfo(req, res, next) {
    try {
      const userId = req.user.id;

      // This would be implemented with relationship queries
      // For now, we'll return placeholder data

      res.status(200).json({
        success: true,
        data: {
          // Family info would be populated from relationships
          familyMembers: [],
        },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Delete the current user's profile
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async deleteProfile(req, res, next) {
    try {
      const userId = req.user.id;

      const deletedProfile = await Profile.findOneAndDelete({ user: userId });

      if (!deletedProfile) {
        return res.status(404).json({
          success: false,
          message: "Profile not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Profile deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ProfileController();
