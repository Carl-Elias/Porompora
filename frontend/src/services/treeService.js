import api from "./apiClient";

const treeService = {
  // Get family tree by user ID
  getUserTree: async (userId) => {
    try {
      const response = await api.get(`/tree/user/${userId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching user tree:", error);
      throw error;
    }
  },

  // Get current user's family tree
  getCurrentUserTree: async () => {
    try {
      const response = await api.get("/tree/me");
      return response.data;
    } catch (error) {
      console.error("Error fetching current user tree:", error);
      throw error;
    }
  },

  // Add a person to the family tree
  addPersonToTree: async (personData) => {
    try {
      const response = await api.post("/tree/person", personData);
      return response.data;
    } catch (error) {
      console.error("Error adding person to tree:", error);
      throw error;
    }
  },

  // Update a person in the family tree
  updatePersonInTree: async (personId, personData) => {
    try {
      const response = await api.put(`/tree/person/${personId}`, personData);
      return response.data;
    } catch (error) {
      console.error("Error updating person in tree:", error);
      throw error;
    }
  },

  // Delete a person from the family tree
  deletePersonFromTree: async (personId) => {
    try {
      const response = await api.delete(`/tree/person/${personId}`);
      return response.data;
    } catch (error) {
      console.error("Error deleting person from tree:", error);
      throw error;
    }
  },

  // Search the family tree
  searchTree: async (query) => {
    try {
      const response = await api.get(
        `/tree/search?q=${encodeURIComponent(query)}`
      );
      return response.data;
    } catch (error) {
      console.error("Error searching tree:", error);
      throw error;
    }
  },
};

export default treeService;
