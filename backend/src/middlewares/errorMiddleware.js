/**
 * Custom error handling middleware for Express
 */

// Error response class for API errors
class ApiError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

// Middleware to handle errors
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Server Error";

  console.error(`Error: ${err.message}`);

  // Log detailed error in development
  if (process.env.NODE_ENV === "development") {
    console.error(err.stack);
  }

  // Handle Mongoose validation errors
  if (err.name === "ValidationError") {
    statusCode = 400;
    const errors = Object.values(err.errors).map((val) => val.message);
    message = `Validation failed: ${errors.join(", ")}`;
  }

  // Handle Mongoose duplicate key errors
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue)[0];
    message = `Duplicate field value entered for ${field}. Please use another value.`;
  }

  // Send appropriate error response
  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
  });
};

// Utility to create 404 error
const notFound = (resource = "Resource") => {
  return new ApiError(`${resource} not found`, 404);
};

// Utility to create unauthorized error
const unauthorized = (message = "Not authorized") => {
  return new ApiError(message, 401);
};

// Utility to create forbidden error
const forbidden = (message = "Access forbidden") => {
  return new ApiError(message, 403);
};

// Utility to create bad request error
const badRequest = (message = "Bad request") => {
  return new ApiError(message, 400);
};

module.exports = {
  ApiError,
  errorHandler,
  notFound,
  unauthorized,
  forbidden,
  badRequest,
};
