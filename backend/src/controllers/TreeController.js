/**
 * Tree Controller
 * Handles requests related to family tree visualization
 */
const TreeUtils = require("../utils/TreeUtils");

class TreeController {
  /**
   * Get the family tree for the current user
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async getUserFamilyTree(req, res, next) {
    try {
      const userId = req.user.id; // From auth middleware
      const { depth = 2 } = req.query;

      const tree = await TreeUtils.generateFamilyTree(userId, parseInt(depth));

      res.status(200).json({
        success: true,
        data: tree,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get the family tree for a specific user
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async getSpecificUserFamilyTree(req, res, next) {
    try {
      const { userId } = req.params;
      const { depth = 2 } = req.query;

      const tree = await TreeUtils.generateFamilyTree(userId, parseInt(depth));

      res.status(200).json({
        success: true,
        data: tree,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get common ancestors between two users
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async getCommonAncestors(req, res, next) {
    try {
      const { userId1, userId2 } = req.params;

      // Get tree data for both users with sufficient depth
      const tree1 = await TreeUtils.generateFamilyTree(userId1, 4);
      const tree2 = await TreeUtils.generateFamilyTree(userId2, 4);

      // Extract all ancestors from both trees
      const ancestors1 = this.extractAncestors(tree1);
      const ancestors2 = this.extractAncestors(tree2);

      // Find common ancestors
      const commonAncestors = ancestors1.filter((ancestor) =>
        ancestors2.some((a) => a.id === ancestor.id)
      );

      res.status(200).json({
        success: true,
        count: commonAncestors.length,
        data: commonAncestors,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Extract all ancestors from a tree
   * @param {Object} node - Tree node
   * @returns {Array} Array of ancestor objects
   */
  extractAncestors(node) {
    if (!node) return [];

    const ancestors = [];

    // Add parents and grandparents to ancestors list
    if (node.children) {
      node.children.forEach((child) => {
        if (
          child.relationToParent === "parent" ||
          child.relationToParent === "grandparent"
        ) {
          ancestors.push({
            id: child.id,
            name: child.name,
            relationToUser: child.relationToParent,
          });

          // Recursively add this parent's parents
          this.extractAncestors(child).forEach((ancestor) => {
            ancestors.push(ancestor);
          });
        }
      });
    }

    return ancestors;
  }
}

module.exports = new TreeController();
