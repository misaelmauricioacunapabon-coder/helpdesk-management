import type { RequestHandler } from "express";
import type { z } from "zod";
import { AppError } from "../utils/app-error.js";

export const validateQuery = (schema: z.ZodType): RequestHandler => {
  return (req, res, next) => {
    const result = schema.safeParse(req.query);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return next(new AppError(JSON.stringify(errors), 400));
    }

    res.locals.validatedQuery = result.data;
    next();
  };
};

export const validateBody = (schema: z.ZodType): RequestHandler => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return next(new AppError(JSON.stringify(errors), 400));
    }

    res.locals.validatedBody = result.data;
    next();
  };
};

export const validateParams = (schema: z.ZodType): RequestHandler => {
  return (req, res, next) => {
    const result = schema.safeParse(req.params);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return next(new AppError(JSON.stringify(errors), 400));
    }

    res.locals.validatedParams = result.data;
    next();
  };
};