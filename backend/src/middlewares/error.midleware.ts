
import type { ErrorRequestHandler } from "express";
import { AppError } from "../utils/app-error.js";

export const errorMiddleware: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next,
) => {
  const isOperationalError = error instanceof AppError;

  const statusCode = isOperationalError
    ? error.statusCode
    : 500;

  const message = isOperationalError
    ? error.message
    : "Error interno del servidor";

  if (statusCode >= 500) {
    console.error("[ERROR]", error);
  }

  if (res.headersSent) {
    return;
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};
