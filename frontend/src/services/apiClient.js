import axios from "axios";
import authService from "./authService";

// Base API configuration
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5003/api";

// Create axios instance with base URL
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: true,
});

// Request interceptor for adding token to request headers
api.interceptors.request.use(
  (config) => {
    console.log("Making request to:", config.url);
    const token = localStorage.getItem("token");

    // Log token existence (not the actual token for security)
    console.log(
      `Token ${token ? "exists" : "does not exist"} for request to ${
        config.url
      }`
    );

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("Authorization header set");
    } else {
      console.warn("No token available for request");
    }

    return config;
  },
  (error) => {
    console.error("Request error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => {
    console.log("API Response:", response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error("API Error:", error);
    if (error.response) {
      console.error("Error Status:", error.response.status);
      console.error("Error Data:", error.response.data);
    } else if (error.request) {
      console.error("No Response Received:", error.request);
    } else {
      console.error("Error Message:", error.message);
    }

    // Handle session expiration
    if (error.response && error.response.status === 401) {
      // The user is not authenticated
      authService.logout();
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;
