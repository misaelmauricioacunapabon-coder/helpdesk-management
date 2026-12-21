
import { prisma } from "../../config/prisma.js";
import { AppError } from "../../utils/app-error.js";

import type { AuthenticatedUser } from "../../type/auth.js";

export async function getTicketHistory(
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

  // Comprobar permisos.
  if (user.role === "CLIENT" && ticket.client_id !== userId) {
    throw new AppError("No tienes permiso para consultar este historial", 403);
  }

  if (
    user.role === "TECHNICIAN" &&
    ticket.technician_id !== userId
  ) {
    throw new AppError("No tienes permiso para consultar este historial", 403);
  }

  if (!["ADMIN", "CLIENT", "TECHNICIAN"].includes(user.role)) {
    throw new AppError("No tienes permiso para consultar este historial", 403);
  }

  const history = await prisma.ticket_history.findMany({
    where: {
      ticket_id: ticketId,
    },
    orderBy: {
      created_at: "desc",
    },
    include: {
      users: {
        select: {
          id: true,
          full_name: true,
        },
      },
    },
  });

  // Convertir BigInt para permitir respuestas JSON.
  return JSON.parse(
    JSON.stringify(history, (_key, value) =>
      typeof value === "bigint" ? value.toString() : value,
    ),
  );
}
