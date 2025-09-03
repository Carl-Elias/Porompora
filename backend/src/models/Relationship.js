const mongoose = require("mongoose");

/**
 * Relationship Schema for MongoDB
 * Defines relationships between users in the family tree
 */
const relationshipSchema = new mongoose.Schema(
  {
    // User who requested the relationship
    requester: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // User who received the request
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Type of relationship
    relationshipType: {
      type: String,
      enum: [
        "parent", // Requester is parent of recipient
        "child", // Requester is child of recipient
        "spouse", // Requester is spouse of recipient
        "sibling", // Requester is sibling of recipient
        "grandparent", // Requester is grandparent of recipient
        "grandchild", // Requester is grandchild of recipient
        "other", // Other relationship, specified in customType
      ],
      required: true,
    },

    // For custom relationship types
    customType: {
      type: String,
    },

    // Status of the relationship request
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected", "canceled"],
      default: "pending",
    },

    // For relationships with a start and end date (e.g., marriages)
    startDate: {
      type: Date,
    },

    endDate: {
      type: Date,
    },

    // Whether the relationship is active
    isActive: {
      type: Boolean,
      default: true,
    },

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
  }
);

// Create a compound index to ensure uniqueness for active relationships
relationshipSchema.index(
  { requester: 1, recipient: 1, relationshipType: 1, isActive: 1 },
  { unique: true, partialFilterExpression: { isActive: true } }
);

// Middleware to update the updatedAt field on save
relationshipSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

// Create the Relationship model
const Relationship = mongoose.model("Relationship", relationshipSchema);

module.exports = Relationship;
