/**
 * TreeUtils
 * Utilities for generating family tree data structures
 */
const RelationshipService = require("../services/RelationshipService");

class TreeUtils {
  /**
   * Generate a family tree for visualization
   * @param {string} userId - ID of the user at the center of the tree
   * @param {number} depth - How many generations to include (default: 2)
   * @returns {Promise<Object>} Tree data structure for visualization
   */
  async generateFamilyTree(userId, depth = 2) {
    try {
      // Track visited nodes to prevent cycles
      const visited = new Set();

      // Generate tree recursively
      const tree = await this.buildTreeNode(userId, depth, visited);

      return tree;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Build a tree node recursively
   * @param {string} userId - ID of the current node
   * @param {number} depth - Remaining depth to explore
   * @param {Set} visited - Set of already visited user IDs
   * @returns {Promise<Object>} Tree node with children
   */
  async buildTreeNode(userId, depth, visited) {
    // Base case: already visited this node or reached max depth
    if (visited.has(userId) || depth <= 0) {
      return null;
    }

    // Mark as visited
    visited.add(userId);

    try {
      // Get user data
      const user = await this.getUserData(userId);
      if (!user) return null;

      // Initialize node
      const node = {
        id: userId,
        name: `${user.firstName} ${user.lastName}`,
        data: {
          birthDate: user.birthDate,
          gender: user.gender,
        },
        relationships: {},
        children: [],
      };

      // If we've reached max depth, don't add children
      if (depth <= 1) {
        return node;
      }

      // Get all relationships for this user
      const relationships = await RelationshipService.getUserRelationships(
        userId
      );

      // Group relationships by type
      const relationshipsByType = this.groupRelationshipsByType(
        userId,
        relationships
      );

      // Add relationship counts to node data
      Object.keys(relationshipsByType).forEach((type) => {
        node.relationships[type] = relationshipsByType[type].length;
      });

      // Process each relationship type to build tree
      for (const [type, relations] of Object.entries(relationshipsByType)) {
        for (const relation of relations) {
          const relatedUserId = relation.requester.equals(userId)
            ? relation.recipient._id.toString()
            : relation.requester._id.toString();

          // Skip if already visited
          if (visited.has(relatedUserId)) continue;

          // Recursively build child node
          const childNode = await this.buildTreeNode(
            relatedUserId,
            depth - 1,
            new Set(visited) // Clone visited set to avoid cross-branch conflicts
          );

          if (childNode) {
            // Add relationship type to the child node
            childNode.relationToParent = type;
            node.children.push(childNode);
          }
        }
      }

      return node;
    } catch (error) {
      console.error(`Error building tree node for user ${userId}:`, error);
      return null;
    }
  }

  /**
   * Get user data needed for tree visualization
   * @param {string} userId - ID of the user
   * @returns {Promise<Object>} User data
   */
  async getUserData(userId) {
    try {
      // In a real implementation, this would fetch from the User model
      // For now, we'll simulate with a placeholder
      const User = require("../models/User");
      const Profile = require("../models/Profile");

      const user = await User.findById(userId).select("username");
      if (!user) return null;

      const profile = await Profile.findOne({ user: userId }).select(
        "firstName lastName birthDate gender"
      );

      return {
        username: user.username,
        firstName: profile?.firstName || "Unknown",
        lastName: profile?.lastName || "User",
        birthDate: profile?.birthDate,
        gender: profile?.gender,
      };
    } catch (error) {
      console.error(`Error fetching user data for ${userId}:`, error);
      return null;
    }
  }

  /**
   * Group relationships by type for a specific user
   * @param {string} userId - ID of the user
   * @param {Array} relationships - Array of relationship objects
   * @returns {Object} Relationships grouped by type
   */
  groupRelationshipsByType(userId, relationships) {
    const grouped = {
      parents: [],
      children: [],
      siblings: [],
      spouses: [],
      grandparents: [],
      grandchildren: [],
      others: [],
    };

    relationships.forEach((rel) => {
      // Skip if not accepted
      if (rel.status !== "accepted") return;

      // Determine relationship type considering direction
      let type;
      if (rel.requester.equals(userId)) {
        type = rel.relationshipType;
      } else {
        // Inverse relationship
        type = this.getInverseRelationType(rel.relationshipType);
      }

      // Add to appropriate group
      switch (type) {
        case "parent":
          grouped.parents.push(rel);
          break;
        case "child":
          grouped.children.push(rel);
          break;
        case "sibling":
          grouped.siblings.push(rel);
          break;
        case "spouse":
          grouped.spouses.push(rel);
          break;
        case "grandparent":
          grouped.grandparents.push(rel);
          break;
        case "grandchild":
          grouped.grandchildren.push(rel);
          break;
        default:
          grouped.others.push(rel);
          break;
      }
    });

    return grouped;
  }

  /**
   * Get the inverse of a relationship type
   * @param {string} relationType - Original relationship type
   * @returns {string} Inverse relationship type
   */
  getInverseRelationType(relationType) {
    const inverseMap = {
      parent: "child",
      child: "parent",
      spouse: "spouse",
      sibling: "sibling",
      grandparent: "grandchild",
      grandchild: "grandparent",
      other: "other",
    };

    return inverseMap[relationType] || "other";
  }
}

module.exports = new TreeUtils();
