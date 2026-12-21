
import { prisma } from "../../config/prisma.js";
import { AppError } from "../../utils/app-error.js";

import type { AuthenticatedUser } from "../../type/auth.js";
import type { CreateCommentInput } from "./comments.schema.js";

// Evita enviar BigInt directamente en JSON.
function serializeComment<T>(comment: T) {
  return JSON.parse(
    JSON.stringify(comment, (_key, value) =>
      typeof value === "bigint" ? value.toString() : value,
    ),
  );
}

// Verificar existencia y permisos del ticket.
async function validateTicketAccess(
  ticketId: bigint,
  user: AuthenticatedUser,
) {
  const ticket = await prisma.tickets.findUnique({
    where: { id: ticketId },
    select: {
      id: true,
      client_id: true,
      technician_id: true,
    },
  });

  if (!ticket) {
    throw new AppError("Ticket no encontrado", 404);
  }

  const userId = BigInt(user.id);

  if (user.role === "ADMIN") {
    return ticket;
  }

  if (user.role === "CLIENT" && ticket.client_id === userId) {
    return ticket;
  }

  if (
    user.role === "TECHNICIAN" &&
    ticket.technician_id === userId
  ) {
    return ticket;
  }

  throw new AppError(
    "No tienes permiso para acceder a los comentarios de este ticket",
    403,
  );
}

// Crear un comentario.
export async function createComment(
  ticketId: bigint,
  data: CreateCommentInput,
  user: AuthenticatedUser,
) {
  await validateTicketAccess(ticketId, user);

  const comment = await prisma.comments.create({
    data: {
      ticket_id: ticketId,
      user_id: BigInt(user.id),
      message: data.message,
    },
    include: {
      users: {
        select: {
          id: true,
          full_name: true,
          email: true,
        },
      },
    },
  });

  return serializeComment(comment);
}

// Obtener comentarios de un ticket.
export async function getComments(
  ticketId: bigint,
  user: AuthenticatedUser,
) {
  await validateTicketAccess(ticketId, user);

  const comments = await prisma.comments.findMany({
    where: {
      ticket_id: ticketId,
    },
    orderBy: {
      created_at: "asc",
    },
    include: {
      users: {
        select: {
          id: true,
          full_name: true,
          email: true,
        },
      },
    },
  });

  return comments.map(serializeComment);
}
