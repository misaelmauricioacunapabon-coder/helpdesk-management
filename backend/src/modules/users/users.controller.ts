
import type { Request, Response } from "express";
import type { UsersQuery } from "./user.schema.js";
import type { AuthenticatedUser } from "../../type/auth.js";
import type {
  CreateUserInput,
  UpdateUserStatusInput,
  UserIdParams,
} from "./user.schema.js";
import { createUser as createUserService, getAllUsers, updateUserStatus } from "./users.service.js";



export const getUsers = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const query = res.locals.validatedQuery as UsersQuery;

  const result = await getAllUsers(query);

  res.status(200).json({
    success: true,
    message: "Usuarios obtenidos correctamente",
    data: result.users,
    pagination: result.pagination,
  });
};


//gestion users
export const createUser = async (_req: Request, res: Response): Promise<void> => {
  const input = res.locals.validatedBody as CreateUserInput;
  const user = await createUserService(input);

  res.status(201).json({
    success: true,
    message: "Usuario creado correctamente",
    data: user,
  });
};

export const changeUserStatus = async (_req: Request, res: Response): Promise<void> => {
  const { id } = res.locals.validatedParams as UserIdParams;
  const { is_active } = res.locals.validatedBody as UpdateUserStatusInput;
  const current = res.locals.authenticatedUser as AuthenticatedUser;

  const user = await updateUserStatus(id, is_active, current.id);

  res.status(200).json({
    success: true,
    message: is_active ? "Usuario activado correctamente" : "Usuario desactivado correctamente",
    data: user,
  });
};

