
import { z } from "zod";

// Validación del ID recibido por la URL.
export const commentTicketIdSchema = z.object({
  id: z
    .string()
    .regex(/^[1-9]\d*$/, "El ID del ticket debe ser un número positivo")
    .transform((value) => BigInt(value)),
});

// Validación del contenido del comentario.
export const createCommentSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, "El comentario no puede estar vacío")
    .max(5000, "El comentario no puede superar los 5000 caracteres"),
});

export type CommentTicketParams = z.infer<
  typeof commentTicketIdSchema
>;

export type CreateCommentInput = z.infer<
  typeof createCommentSchema
>;
