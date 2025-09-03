/**
 * Relationship Routes
 * Handles routes related to user relationships
 */
const express = require("express");
const router = express.Router();
const RelationshipController = require("../controllers/RelationshipController");
const { authenticateToken } = require("../middlewares/authMiddleware");

// All routes require authentication
router.use(authenticateToken);

// Create a new relationship request
router.post("/", RelationshipController.createRelationship);

// Get all relationships for the authenticated user
router.get("/", RelationshipController.getUserRelationships);

// Get pending relationship requests for the authenticated user
router.get("/pending", RelationshipController.getPendingRequests);

// Update the status of a relationship (accept/reject/cancel)
router.patch(
  "/:relationshipId/status",
  RelationshipController.updateRelationshipStatus
);

// Delete a relationship
router.delete("/:relationshipId", RelationshipController.deleteRelationship);

// Propagate relationships to extended family
router.post("/propagate", RelationshipController.propagateRelationships);

module.exports = router;
