/**
 * Porompora Backend Application Entry Point
 */
const dotenv = require("dotenv");
const path = require("path");
const http = require("http");
const socketIo = require("socket.io");

// Load environment variables
dotenv.config();

// Import server
const app = require("./server");

// Create HTTP server using the Express app
const server = http.createServer(app);

// Create Socket.io server for real-time updates
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// Socket.io connection handling
io.on("connection", (socket) => {
  console.log("New client connected");

  // Join a room specific to the user for private notifications
  socket.on("join", (userId) => {
    socket.join(`user_${userId}`);
    console.log(`User ${userId} joined their private room`);
  });

  // Handle relationship request notifications
  socket.on("relationshipRequest", (data) => {
    socket.to(`user_${data.recipientId}`).emit("newRelationshipRequest", data);
  });

  // Handle relationship status updates
  socket.on("relationshipUpdate", (data) => {
    socket.to(`user_${data.userId}`).emit("relationshipStatusChanged", data);
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    console.log("Client disconnected");
  });
});

// Export the app, server and io for testing
module.exports = { app, server, io };

// Start the server on a different port to avoid conflicts
const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log(
    `Server running in ${
      process.env.NODE_ENV || "development"
    } mode on port ${PORT}`
  );
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err);
  // Graceful shutdown
  server.close(() => process.exit(1));
});
