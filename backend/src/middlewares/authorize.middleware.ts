import type { RequestHandler } from "express";
import { AppError } from "../utils/app-error.js";
import type { AuthenticatedUser } from "../type/auth.js";

export const authorize = (...allowedRoles: string[]): RequestHandler => {
  return (_req, res, next) => {
    const user = res.locals.authenticatedUser as
      | AuthenticatedUser
      | undefined;

    if (!user) {
      return next(new AppError("No estás autenticado", 401));
    }

    if (!allowedRoles.includes(user.role)) {
      return next(
        new AppError(
          "No tienes permisos para realizar esta acción",
          403,
        ),
      );
    }

    next();
  };
};