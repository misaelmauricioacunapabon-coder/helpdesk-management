
import { Router } from "express";

import { authenticate } from "../../middlewares/auth.middleware.js";
import {
  validateBody,
  validateParams,
} from "../../middlewares/validate.middleware.js";

import {
  commentTicketIdSchema,
  createCommentSchema,
} from "./comments.schema.js";

import {
  createComment,
  getComments,
} from "./comments.controller.js";

const router = Router({ mergeParams: true });

// Todas las rutas requieren autenticación.
router.use(authenticate);

// Crear comentario.
router.post(
  "/",
  validateParams(commentTicketIdSchema),
  validateBody(createCommentSchema),
  createComment,
);

// Consultar comentarios.
router.get(
  "/",
  validateParams(commentTicketIdSchema),
  getComments,
);

export default router;
