/**
 * RelationshipService
 * Handles business logic related to relationships between users
 */
const Relationship = require("../models/Relationship");
const User = require("../models/User");

class RelationshipService {
  /**
   * Create a new relationship request
   * @param {Object} relationshipData - Data for the new relationship
   * @returns {Promise<Object>} The created relationship
   */
  async createRelationshipRequest(relationshipData) {
    try {
      // Check if users exist
      const requesterExists = await User.exists({
        _id: relationshipData.requester,
      });
      const recipientExists = await User.exists({
        _id: relationshipData.recipient,
      });

      if (!requesterExists || !recipientExists) {
        throw new Error("One or both users do not exist");
      }

      // Check if there's already an active relationship of this type
      const existingRelationship = await Relationship.findOne({
        requester: relationshipData.requester,
        recipient: relationshipData.recipient,
        relationshipType: relationshipData.relationshipType,
        isActive: true,
      });

      if (existingRelationship) {
        throw new Error(
          "A relationship of this type already exists between these users"
        );
      }

      // Create new relationship
      const relationship = new Relationship(relationshipData);
      return await relationship.save();
    } catch (error) {
      throw error;
    }
  }

  /**
   * Update the status of a relationship
   * @param {string} relationshipId - ID of the relationship to update
   * @param {string} status - New status ('accepted', 'rejected', 'canceled')
   * @returns {Promise<Object>} Updated relationship
   */
  async updateRelationshipStatus(relationshipId, status) {
    try {
      const relationship = await Relationship.findById(relationshipId);
      if (!relationship) {
        throw new Error("Relationship not found");
      }

      relationship.status = status;

      // If relationship is accepted, create the inverse relationship automatically
      if (status === "accepted") {
        await this.createInverseRelationship(relationship);
      }

      return await relationship.save();
    } catch (error) {
      throw error;
    }
  }

  /**
   * Create the inverse relationship when a relationship is accepted
   * @param {Object} relationship - The original relationship
   * @returns {Promise<Object>} The created inverse relationship
   */
  async createInverseRelationship(relationship) {
    try {
      // Map to determine inverse relationship types
      const inverseRelationshipMap = {
        parent: "child",
        child: "parent",
        spouse: "spouse",
        sibling: "sibling",
        grandparent: "grandchild",
        grandchild: "grandparent",
        other: "other",
      };

      // Check if inverse relationship already exists
      const existingInverse = await Relationship.findOne({
        requester: relationship.recipient,
        recipient: relationship.requester,
        relationshipType: inverseRelationshipMap[relationship.relationshipType],
        isActive: true,
      });

      if (existingInverse) {
        // Update status if it exists
        existingInverse.status = "accepted";
        return await existingInverse.save();
      } else {
        // Create new inverse relationship
        const inverseRelationship = new Relationship({
          requester: relationship.recipient,
          recipient: relationship.requester,
          relationshipType:
            inverseRelationshipMap[relationship.relationshipType],
          customType: relationship.customType,
          status: "accepted",
          startDate: relationship.startDate,
          endDate: relationship.endDate,
          isActive: true,
        });

        return await inverseRelationship.save();
      }
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get all relationships for a user
   * @param {string} userId - ID of the user
   * @returns {Promise<Array>} Array of relationships
   */
  async getUserRelationships(userId) {
    try {
      // Get relationships where user is either requester or recipient
      return await Relationship.find({
        $or: [{ requester: userId }, { recipient: userId }],
        isActive: true,
      }).populate("requester recipient", "username email");
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get pending relationship requests for a user
   * @param {string} userId - ID of the user
   * @returns {Promise<Array>} Array of pending relationship requests
   */
  async getPendingRequests(userId) {
    try {
      return await Relationship.find({
        recipient: userId,
        status: "pending",
        isActive: true,
      }).populate("requester", "username email");
    } catch (error) {
      throw error;
    }
  }

  /**
   * Delete a relationship
   * @param {string} relationshipId - ID of the relationship to delete
   * @returns {Promise<Boolean>} Success status
   */
  async deleteRelationship(relationshipId) {
    try {
      // Soft delete by setting isActive to false
      const relationship = await Relationship.findById(relationshipId);
      if (!relationship) {
        throw new Error("Relationship not found");
      }

      relationship.isActive = false;
      await relationship.save();

      // Also deactivate the inverse relationship if it exists
      const inverseRelationship = await Relationship.findOne({
        requester: relationship.recipient,
        recipient: relationship.requester,
        isActive: true,
      });

      if (inverseRelationship) {
        inverseRelationship.isActive = false;
        await inverseRelationship.save();
      }

      return true;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Propagate relationships to extended family
   * For example, if A is parent of B, and B is parent of C, then A is grandparent of C
   * @param {string} userId - ID of the user whose relationships need propagation
   * @returns {Promise<Array>} New relationships created through propagation
   */
  async propagateRelationships(userId) {
    try {
      const newRelationships = [];

      // Get all direct relationships for the user
      const directRelationships = await this.getUserRelationships(userId);

      // For each direct relationship
      for (const relationship of directRelationships) {
        // Skip if not accepted yet
        if (relationship.status !== "accepted") continue;

        // Determine which ID is the other person (not userId)
        const otherPersonId = relationship.requester.equals(userId)
          ? relationship.recipient._id
          : relationship.requester._id;

        // Get all relationships of the other person
        const secondDegreeRelationships = await this.getUserRelationships(
          otherPersonId
        );

        // Apply relationship propagation rules
        for (const secondRelationship of secondDegreeRelationships) {
          // Skip self-relationships or relationships with the original user
          if (
            secondRelationship.requester.equals(userId) ||
            secondRelationship.recipient.equals(userId)
          ) {
            continue;
          }

          // Determine the third person ID (not userId or otherPersonId)
          const thirdPersonId = secondRelationship.requester.equals(
            otherPersonId
          )
            ? secondRelationship.recipient._id
            : secondRelationship.requester._id;

          // Apply propagation rules based on relationship types
          const propagatedType = this.determineExtendedRelationship(
            relationship.requester.equals(userId)
              ? relationship.relationshipType
              : this.getInverseRelationType(relationship.relationshipType),
            secondRelationship.requester.equals(otherPersonId)
              ? secondRelationship.relationshipType
              : this.getInverseRelationType(secondRelationship.relationshipType)
          );

          // If a valid propagated relationship type was determined
          if (propagatedType) {
            // Create the new relationship
            try {
              const newRelationship = await this.createRelationshipRequest({
                requester: userId,
                recipient: thirdPersonId,
                relationshipType: propagatedType,
                status: "accepted", // Auto-accept propagated relationships
                isActive: true,
              });

              newRelationships.push(newRelationship);
            } catch (e) {
              // Relationship might already exist, continue with the next one
              continue;
            }
          }
        }
      }

      return newRelationships;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Determine the extended relationship based on two direct relationships
   * @param {string} relationTypeA - First relationship type
   * @param {string} relationTypeB - Second relationship type
   * @returns {string|null} The extended relationship type or null if not applicable
   */
  determineExtendedRelationship(relationTypeA, relationTypeB) {
    // Define propagation rules
    const propagationRules = {
      // If A is parent of B and B is parent of C, then A is grandparent of C
      "parent+parent": "grandparent",

      // If A is child of B and B is child of C, then A is grandchild of C
      "child+child": "grandchild",

      // If A is parent of B and B is spouse of C, then A is parent-in-law of C
      "parent+spouse": "other", // Parent-in-law

      // If A is child of B and B is spouse of C, then A is stepchild of C
      "child+spouse": "other", // Stepchild

      // If A is spouse of B and B is parent of C, then A is stepparent of C
      "spouse+parent": "other", // Stepparent

      // If A is spouse of B and B is child of C, then A is child-in-law of C
      "spouse+child": "other", // Child-in-law

      // If A is sibling of B and B is parent of C, then A is uncle/aunt of C
      "sibling+parent": "other", // Uncle/Aunt

      // If A is parent of B and B is sibling of C, then A is uncle/aunt of C
      "parent+sibling": "other", // Uncle/Aunt
    };

    const key = `${relationTypeA}+${relationTypeB}`;
    return propagationRules[key] || null;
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

module.exports = new RelationshipService();
