import mongoose from "mongoose";

export const createHttpError = (status, message, errors) => {
  const err = new Error(message);
  err.status = status;
  if (errors !== undefined) err.errors = errors;
  return err;
};

export const notFound = (_req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
};

export const errorHandler = (err, _req, res, _next) => {
  let status = err.status || 500;
  let message = err.message || "Server error";
  const errors = err.errors;

  if (err instanceof mongoose.Error.CastError) {
    status = 400;
    message = `Invalid ${err.path}`;
  } else if (err instanceof mongoose.Error.ValidationError) {
    status = 400;
    message = "Database validation failed";
  } else if (err.code === 11000) {
    status = 409;
    message = "Duplicate resource conflict";
  }

  if (status >= 500 && process.env.NODE_ENV !== "test") {
    console.error(err);
  }

  res.status(status).json({
    success: false,
    message,
    ...(errors ? { errors } : {}),
  });
};
