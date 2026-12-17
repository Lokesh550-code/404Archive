import type {
  Response,
  Request,
  NextFunction,
  ErrorRequestHandler,
} from "express";
import { ApiError } from "../utils/ApiError.js";
import logger from "../config/logger.js";
import multer from "multer";

export const errorHandler: ErrorRequestHandler = (
  err,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let statusCode: number = 500;
  let message: string = "Internal server error";
  let errors: unknown[] = [];

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
    errors = err.errors;
  }

  if (err instanceof multer.MulterError) {
    statusCode = 400;
    message = `${err.field}: ${err.message}`;
  }

  if (err.code === 11000) {
    statusCode = 409;
    message = "Resource already exists";
  }

  logger.error({ err });
  res.status(statusCode).json({
    statusCode: statusCode,
    success: false,
    message: message,
    errors: errors,
  });
};
