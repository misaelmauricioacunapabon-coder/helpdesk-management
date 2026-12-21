
import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/app-error.js";

export const notFoundMiddleware = (
  _req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  next(new AppError("Ruta no encontrada", 404));
};
