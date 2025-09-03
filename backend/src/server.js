/**
 * Porompora Backend Server
 * Main entry point for the backend application
 */
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const { errorHandler } = require("./middlewares/errorMiddleware");

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

// Initialize Express app
const app = express();

// Basic middleware with increased payload size limit (25MB)
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ extended: true, limit: "25mb" }));

// Enable CORS for development
app.use(
  cors({
    origin: [
      "http://localhost:3003",
      "http://localhost:5173",
      "http://127.0.0.1:3003",
      "http://127.0.0.1:5173",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept"],
  })
);

// Disable some security features for development
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

// Logging middleware
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/profiles", require("./routes/profileRoutes"));
app.use("/api/relationships", require("./routes/relationshipRoutes"));
app.use("/api/tree", require("./routes/treeRoutes"));
app.use("/api/search", require("./routes/searchRoutes"));

// Development routes (remove in production)
if (process.env.NODE_ENV === "development") {
  app.use("/api/dev", require("./routes/devRoutes"));
}

// Base route
app.get("/", (req, res) => {
  res.send("Porompora API is running...");
});

// Handle socket.io polling route that's causing 404s
app.get("/get-tree/:userId", (req, res) => {
  res.redirect(`/api/tree/user/${req.params.userId}`);
});

// Error handling middleware
app.use(errorHandler);

// Handle unhandled promise rejections
process.on("unhandledRejection", (err, promise) => {
  console.error(`Error: ${err.message}`);
  // Since we're not starting the server here anymore, just log the error
  console.error(err);
});

// Export the app to be used in index.js
module.exports = app;
