/**
 * Relationship Controller
 * Handles HTTP requests related to relationships
 */
const RelationshipService = require("../services/RelationshipService");

class RelationshipController {
  /**
   * Create a new relationship request
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async createRelationship(req, res, next) {
    try {
      const { recipientId, relationshipType, customType, startDate, endDate } =
        req.body;
      const requesterId = req.user.id; // From auth middleware

      const relationship = await RelationshipService.createRelationshipRequest({
        requester: requesterId,
        recipient: recipientId,
        relationshipType,
        customType,
        startDate,
        endDate,
      });

      res.status(201).json({
        success: true,
        data: relationship,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update a relationship request status
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async updateRelationshipStatus(req, res, next) {
    try {
      const { relationshipId } = req.params;
      const { status } = req.body;

      const relationship = await RelationshipService.updateRelationshipStatus(
        relationshipId,
        status
      );

      res.status(200).json({
        success: true,
        data: relationship,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get all relationships for the current user
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async getUserRelationships(req, res, next) {
    try {
      const userId = req.user.id; // From auth middleware

      const relationships = await RelationshipService.getUserRelationships(
        userId
      );

      res.status(200).json({
        success: true,
        data: relationships,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get pending relationship requests for the current user
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async getPendingRequests(req, res, next) {
    try {
      const userId = req.user.id; // From auth middleware

      const pendingRequests = await RelationshipService.getPendingRequests(
        userId
      );

      res.status(200).json({
        success: true,
        count: pendingRequests.length,
        data: pendingRequests,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Delete a relationship
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async deleteRelationship(req, res, next) {
    try {
      const { relationshipId } = req.params;

      await RelationshipService.deleteRelationship(relationshipId);

      res.status(200).json({
        success: true,
        message: "Relationship deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Propagate relationships to extended family
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async propagateRelationships(req, res, next) {
    try {
      const userId = req.user.id; // From auth middleware

      const newRelationships = await RelationshipService.propagateRelationships(
        userId
      );

      res.status(200).json({
        success: true,
        count: newRelationships.length,
        data: newRelationships,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new RelationshipController();
