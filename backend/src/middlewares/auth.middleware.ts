import type { RequestHandler } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";

import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/app-error.js";

export const authenticate: RequestHandler = async (
  req,
  res,
  next,
) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return next(new AppError("Token de autenticación requerido", 401));
  }

  const token = authorization.slice(7);
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    return next(new Error("JWT_SECRET no está configurada"));
  }

  let payload: string | JwtPayload;

  try {
    payload = jwt.verify(token, secret);
  } catch {
    return next(new AppError("Token inválido o expirado", 401));
  }

  if (
    typeof payload === "string" ||
    typeof payload.sub !== "string" ||
    !/^\d+$/.test(payload.sub)
  ) {
    return next(new AppError("Token inválido", 401));
  }

  const user = await prisma.users.findUnique({
    where: {
      id: BigInt(payload.sub),
    },
    select: {
      id: true,
      full_name: true,
      email: true,
      is_active: true,
      roles: {
        select: {
          name: true,
        },
      },
    },
  });

  if (!user) {
    return next(new AppError("Usuario no encontrado", 401));
  }

  if (!user.is_active) {
    return next(new AppError("La cuenta está desactivada", 403));
  }

  res.locals.authenticatedUser = {
    id: user.id.toString(),
    full_name: user.full_name,
    email: user.email,
    role: user.roles.name,
  };

  next();
};