import api from "./apiClient";

const relationshipService = {
  // Get all relationships for current user
  getUserRelationships: async () => {
    try {
      const response = await api.get("/relationships/me");
      return response.data;
    } catch (error) {
      console.error("Error fetching relationships:", error);
      throw error;
    }
  },

  // Get relationships by type
  getRelationshipsByType: async (type) => {
    try {
      const response = await api.get(`/relationships/type/${type}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching ${type} relationships:`, error);
      throw error;
    }
  },

  // Create new relationship
  createRelationship: async (relationshipData) => {
    try {
      const response = await api.post("/relationships", relationshipData);
      return response.data;
    } catch (error) {
      console.error("Error creating relationship:", error);
      throw error;
    }
  },

  // Update relationship
  updateRelationship: async (relationshipId, relationshipData) => {
    try {
      const response = await api.put(
        `/relationships/${relationshipId}`,
        relationshipData
      );
      return response.data;
    } catch (error) {
      console.error("Error updating relationship:", error);
      throw error;
    }
  },

  // Delete relationship
  deleteRelationship: async (relationshipId) => {
    try {
      const response = await api.delete(`/relationships/${relationshipId}`);
      return response.data;
    } catch (error) {
      console.error("Error deleting relationship:", error);
      throw error;
    }
  },

  // Get relationship types
  getRelationshipTypes: async () => {
    try {
      const response = await api.get("/relationships/types");
      return response.data;
    } catch (error) {
      console.error("Error fetching relationship types:", error);
      throw error;
    }
  },

  // Verify relationship
  verifyRelationship: async (relationshipId) => {
    try {
      const response = await api.put(`/relationships/${relationshipId}/verify`);
      return response.data;
    } catch (error) {
      console.error("Error verifying relationship:", error);
      throw error;
    }
  },
};

export default relationshipService;
