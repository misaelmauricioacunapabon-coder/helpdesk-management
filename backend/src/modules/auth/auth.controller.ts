import type { Request, Response } from "express";

import { loginUser, registerUser } from "./auth.service.js";
import type { LoginInput, RegisterInput } from "./auth.schema.js";
import type { AuthenticatedUser } from "../../type/auth.js";

export const register = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const input = res.locals.validatedBody as RegisterInput;
  const result = await registerUser(input);

  res.status(201).json({
    success: true,
    message: "Usuario registrado correctamente",
    data: result,
  });
};

export const login = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const input = res.locals.validatedBody as LoginInput;
  const result = await loginUser(input);

  res.status(200).json({
    success: true,
    message: "Inicio de sesión correcto",
    data: result,
  });
};


export const getCurrentUser = (
  _req: Request,
  res: Response,
): void => {
  const user = res.locals.authenticatedUser as AuthenticatedUser;

  res.status(200).json({
    success: true,
    message: "Usuario autenticado correctamente",
    data: user,
  });
};
