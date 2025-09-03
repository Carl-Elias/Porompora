import api from "./apiClient";

const searchService = {
  // Search for users
  searchUsers: async (query) => {
    try {
      const response = await api.get(
        `/search/users?q=${encodeURIComponent(query)}`
      );
      return response.data;
    } catch (error) {
      console.error("Error searching users:", error);
      throw error;
    }
  },

  // Search for family members
  searchFamily: async (query) => {
    try {
      const response = await api.get(
        `/search/family?q=${encodeURIComponent(query)}`
      );
      return response.data;
    } catch (error) {
      console.error("Error searching family members:", error);
      throw error;
    }
  },

  // Advanced search with filters
  advancedSearch: async (filters) => {
    try {
      const response = await api.post("/search/advanced", filters);
      return response.data;
    } catch (error) {
      console.error("Error performing advanced search:", error);
      throw error;
    }
  },

  // Search suggestions
  getSuggestions: async (query) => {
    try {
      const response = await api.get(
        `/search/suggestions?q=${encodeURIComponent(query)}`
      );
      return response.data;
    } catch (error) {
      console.error("Error getting search suggestions:", error);
      throw error;
    }
  },
};

export default searchService;
