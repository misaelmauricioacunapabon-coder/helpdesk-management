
import type { RequestHandler } from "express";

import type { AuthenticatedUser } from "../../type/auth.js";
import type {
  CommentTicketParams,
  CreateCommentInput,
} from "./comments.schema.js";

import * as commentService from "./comments.service.js";

// Crear comentario.
export const createComment: RequestHandler = async (
  _req,
  res,
) => {
  const { id } = res.locals.validatedParams as CommentTicketParams;
  const data = res.locals.validatedBody as CreateCommentInput;
  const user = res.locals.authenticatedUser as AuthenticatedUser;

  const comment = await commentService.createComment(
    id,
    data,
    user,
  );

  res.status(201).json({
    success: true,
    message: "Comentario creado correctamente",
    data: comment,
  });
};

// Listar comentarios.
export const getComments: RequestHandler = async (
  _req,
  res,
) => {
  const { id } = res.locals.validatedParams as CommentTicketParams;
  const user = res.locals.authenticatedUser as AuthenticatedUser;

  const comments = await commentService.getComments(id, user);

  res.status(200).json({
    success: true,
    message: "Comentarios obtenidos correctamente",
    data: comments,
  });
};
