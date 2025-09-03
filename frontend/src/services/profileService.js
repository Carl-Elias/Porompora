import api from "./apiClient";

const profileService = {
  // Get user profile by ID
  getProfileById: async (userId) => {
    try {
      const response = await api.get(`/profiles/${userId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching profile:", error);
      throw error;
    }
  },

  // Get current user's profile
  getCurrentProfile: async () => {
    try {
      const response = await api.get("/profiles/me");
      return response.data;
    } catch (error) {
      console.error("Error fetching current profile:", error);

      // Create more specific error messages based on the error
      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        if (error.response.status === 401) {
          throw new Error("Authentication error. Please log in again.");
        } else if (error.response.status === 404) {
          throw new Error("Profile not found. Please create a profile first.");
        } else {
          throw new Error(
            `Server error: ${
              error.response.data.message || "Unknown server error"
            }`
          );
        }
      } else if (error.request) {
        // The request was made but no response was received
        throw new Error(
          "No response from server. Please check your connection."
        );
      } else {
        // Something happened in setting up the request
        throw error;
      }
    }
  },

  // Update user profile
  updateProfile: async (profileData) => {
    try {
      const response = await api.put("/profiles/me", profileData);
      return response.data;
    } catch (error) {
      console.error("Error updating profile:", error);
      throw error;
    }
  },

  // Upload profile photo
  uploadProfilePhoto: async (photoData) => {
    try {
      console.log("profileService: Preparing to upload photo");
      // Check if token exists before even trying
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No auth token available for photo upload");
        throw new Error("Authentication required");
      }

      // Check data validity
      if (!photoData || !photoData.photo) {
        console.error("Invalid photo data provided");
        throw new Error("Invalid photo data");
      }

      // Send the Base64 encoded photo directly
      console.log(
        "profileService: Sending photo, size:",
        photoData.photo.length
      );
      const response = await api.post("/profiles/me/photo", photoData, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // Explicitly set token again
        },
      });

      return response.data;
    } catch (error) {
      console.error("Error uploading photo:", error);
      throw error;
    }
  },

  // Get family information
  getFamilyInfo: async () => {
    try {
      const response = await api.get("/profiles/me/family");
      return response.data;
    } catch (error) {
      console.error("Error fetching family info:", error);
      throw error;
    }
  },
};

export default profileService;
