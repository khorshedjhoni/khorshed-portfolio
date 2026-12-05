import { env } from "../config/env.js";

export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  console.error("Request error:", error);
  const suppliedStatus = Number.isInteger(error.statusCode) ? error.statusCode : error.status;
  const statusCode = Number.isInteger(suppliedStatus) && suppliedStatus >= 400 && suppliedStatus <= 599
    ? suppliedStatus
    : 500;
  res.status(statusCode).json({
    message: statusCode >= 500 && env.nodeEnv === "production"
      ? "An unexpected server error occurred."
      : error.message || "An unexpected server error occurred.",
  });
}
