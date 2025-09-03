const mongoose = require("mongoose");

/**
 * Profile Schema for MongoDB
 * Contains extended user information beyond basic account details
 */
const profileSchema = new mongoose.Schema(
  {
    // Reference to the User model
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    // Basic profile info
    bio: {
      type: String,
      maxlength: [500, "Bio cannot be more than 500 characters"],
    },

    // Location information
    birthPlace: {
      type: String,
    },
    currentResidence: {
      type: String,
    },

    // Profile photos
    profilePhoto: {
      type: String, // URL to photo
      default: "default-avatar.png",
    },
    coverPhoto: {
      type: String, // URL to cover photo
    },

    // Contact information
    contactInfo: {
      phone: {
        type: String,
      },
      email: {
        type: String,
        match: [
          /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
          "Please add a valid email",
        ],
      },
      socialMedia: [
        {
          platform: {
            type: String,
            enum: ["Facebook", "Twitter", "Instagram", "LinkedIn", "Other"],
          },
          url: {
            type: String,
          },
        },
      ],
    },

    // Privacy settings
    privacySettings: {
      profileVisibility: {
        type: String,
        enum: ["public", "family", "private"],
        default: "public",
      },
      contactInfoVisibility: {
        type: String,
        enum: ["public", "family", "private"],
        default: "family",
      },
      birthDateVisibility: {
        type: String,
        enum: ["public", "family", "private"],
        default: "family",
      },
    },

    // Life events (marriages, graduations, etc.)
    lifeEvents: [
      {
        eventType: {
          type: String,
          required: true,
        },
        date: {
          type: Date,
        },
        endDate: {
          type: Date, // For events with a duration, like education or jobs
        },
        description: {
          type: String,
        },
        location: {
          type: String,
        },
        photos: [String], // URLs to photos related to this event
      },
    ],

    // Timestamps
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Middleware to update the updatedAt field on save
profileSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

// Create the Profile model
const Profile = mongoose.model("Profile", profileSchema);

module.exports = Profile;
