
import type { Request, Response } from "express";
import { getAllUsers } from "./users.service.js";
import type { UsersQuery } from "./user.schema.js";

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