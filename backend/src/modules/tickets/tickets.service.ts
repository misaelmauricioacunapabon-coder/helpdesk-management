
import { prisma } from "../../config/prisma.js";
import { AppError } from "../../utils/app-error.js";

import type { AuthenticatedUser } from "../../type/auth.js";

import type {
  CreateTicketInput,
  UpdateTicketInput,
  AssignTechnicianInput,
  UpdateTicketStatusInput,
  UpdateTicketPriorityInput,
  TicketsQuery,
} from "./tickets.schema.js";

// Campos relacionados que devolveremos en las respuestas.
const ticketRelations = {
  categories: {
    select: {
      id: true,
      name: true,
    },
  },
  users_tickets_client_idTousers: {
    select: {
      id: true,
      full_name: true,
      email: true,
    },
  },
  users_tickets_technician_idTousers: {
    select: {
      id: true,
      full_name: true,
      email: true,
    },
  },
};

// Evita enviar BigInt directamente en JSON.
function serializeTicket<T extends Record<string, any>>(ticket: T) {
  return JSON.parse(
    JSON.stringify(ticket, (_key, value) =>
      typeof value === "bigint" ? value.toString() : value,
    ),
  );
}

// Comprueba que el usuario pueda acceder al ticket.
function checkTicketAccess(
  ticket: { client_id: bigint; technician_id: bigint | null },
  user: AuthenticatedUser,
) {
  const userId = BigInt(user.id);

  if (user.role === "ADMIN") return;

  if (user.role === "CLIENT" && ticket.client_id === userId) return;

  if (
    user.role === "TECHNICIAN" &&
    ticket.technician_id === userId
  ) {
    return;
  }

  throw new AppError("No tienes permiso para acceder a este ticket", 403);
}

// Comprueba que una categoría exista y esté activa.
async function validateActiveCategory(categoryId: number) {
  const category = await prisma.categories.findFirst({
    where: {
      id: categoryId,
      is_active: true,
    },
  });

  if (!category) {
    throw new AppError("La categoría no existe o está inactiva", 400);
  }
}

// Crear ticket.
export async function createTicket(
  data: CreateTicketInput,
  user: AuthenticatedUser,
) {
  if (user.role !== "CLIENT") {
    throw new AppError("Solo los clientes pueden crear tickets", 403);
  }

  await validateActiveCategory(data.category_id);

  const ticket = await prisma.tickets.create({
    data: {
      title: data.title,
      description: data.description,
      category_id: data.category_id,
      client_id: BigInt(user.id),
    },
    include: ticketRelations,
  });

  return serializeTicket(ticket);
}

// Listar tickets según el rol y los filtros.
export async function getTickets(
  filters: TicketsQuery,
  user: AuthenticatedUser,
) {
  const { page, limit, status, priority, category_id } = filters;

  const where: {
    client_id?: bigint;
    technician_id?: bigint;
    status?: typeof status;
    priority?: typeof priority;
    category_id?: number;
  } = {};

  if (user.role === "CLIENT") {
    where.client_id = BigInt(user.id);
  } else if (user.role === "TECHNICIAN") {
    where.technician_id = BigInt(user.id);
  } else if (user.role !== "ADMIN") {
    throw new AppError("No tienes permiso para consultar tickets", 403);
  }

  if (status) where.status = status;
  if (priority) where.priority = priority;
  if (category_id) where.category_id = category_id;

  const [tickets, total] = await prisma.$transaction([
    prisma.tickets.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: {
        created_at: "desc",
      },
      include: ticketRelations,
    }),
    prisma.tickets.count({ where }),
  ]);

  return {
    data: tickets.map(serializeTicket),
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
}

// Obtener un ticket por ID.
export async function getTicketById(
  id: bigint,
  user: AuthenticatedUser,
) {
  const ticket = await prisma.tickets.findUnique({
    where: { id },
    include: {
      ...ticketRelations,
      comments: {
        orderBy: { created_at: "asc" },
        include: {
          users: {
            select: {
              id: true,
              full_name: true,
              email: true,
            },
          },
        },
      },
      ticket_history: {
        orderBy: { created_at: "desc" },
        include: {
          users: {
            select: {
              id: true,
              full_name: true,
            },
          },
        },
      },
    },
  });

  if (!ticket) {
    throw new AppError("Ticket no encontrado", 404);
  }

  checkTicketAccess(ticket, user);

  return serializeTicket(ticket);
}

// Actualizar información de un ticket.
export async function updateTicket(
  id: bigint,
  data: UpdateTicketInput,
  user: AuthenticatedUser,
) {
  const existingTicket = await prisma.tickets.findUnique({
    where: { id },
  });

  if (!existingTicket) {
    throw new AppError("Ticket no encontrado", 404);
  }

  checkTicketAccess(existingTicket, user);

  if (
    user.role === "CLIENT" &&
    existingTicket.status !== "OPEN"
  ) {
    throw new AppError(
      "Solo puedes modificar tus tickets mientras estén abiertos",
      403,
    );
  }

  if (user.role !== "ADMIN" && user.role !== "CLIENT") {
    throw new AppError("No tienes permiso para modificar este ticket", 403);
  }

  if (data.category_id !== undefined) {
    await validateActiveCategory(data.category_id);
  }

  const ticket = await prisma.tickets.update({
    where: { id },
    data,
    include: ticketRelations,
  });

  return serializeTicket(ticket);
}

// Asignar o retirar un técnico.
export async function assignTechnician(
  id: bigint,
  data: AssignTechnicianInput,
) {
  const existingTicket = await prisma.tickets.findUnique({
    where: { id },
  });

  if (!existingTicket) {
    throw new AppError("Ticket no encontrado", 404);
  }

  if (data.technician_id !== null) {
    const technician = await prisma.users.findUnique({
      where: { id: data.technician_id },
      include: {
        roles: {
          select: { name: true },
        },
      },
    });

    if (!technician || !technician.is_active) {
      throw new AppError("El técnico no existe o está inactivo", 400);
    }

    if (technician.roles.name !== "TECHNICIAN") {
      throw new AppError("El usuario seleccionado no es un técnico", 400);
    }

    if (data.technician_id === existingTicket.client_id) {
      throw new AppError(
        "El cliente no puede ser asignado como técnico de su propio ticket",
        400,
      );
    }
  }

  const ticket = await prisma.tickets.update({
    where: { id },
    data: {
      technician_id: data.technician_id,
    },
    include: ticketRelations,
  });

  return serializeTicket(ticket);
}

// Cambiar estado y guardar historial en una transacción.
// Cambiar estado y guardar historial en una transacción.
export async function updateTicketStatus(
  id: bigint,
  data: UpdateTicketStatusInput,
  user: AuthenticatedUser,
) {
  return prisma.$transaction(async (tx) => {
    // Obtener el estado actual dentro de la transacción.
    const existingTicket = await tx.tickets.findUnique({
      where: { id },
    });

    if (!existingTicket) {
      throw new AppError("Ticket no encontrado", 404);
    }

    // Comprobar permisos.
    if (user.role === "TECHNICIAN") {
      checkTicketAccess(existingTicket, user);
    } else if (user.role !== "ADMIN") {
      throw new AppError(
        "No tienes permiso para cambiar el estado",
        403,
      );
    }

    const currentStatus = existingTicket.status;
    const newStatus = data.status;

    if (currentStatus === newStatus) {
      throw new AppError("El ticket ya tiene ese estado", 400);
    }

    // Transiciones normales permitidas.
    const allowedTransitions: Record<string, string[]> = {
      OPEN: ["IN_PROGRESS"],
      IN_PROGRESS: ["RESOLVED"],
      RESOLVED: ["CLOSED"],
      CLOSED: [],
    };

    const isNormalTransition =
      allowedTransitions[currentStatus]?.includes(newStatus) ?? false;

    // Reapertura exclusiva para ADMIN.
    const isReopening =
      user.role === "ADMIN" &&
      (currentStatus === "RESOLVED" || currentStatus === "CLOSED") &&
      newStatus === "IN_PROGRESS";

    if (!isNormalTransition && !isReopening) {
      throw new AppError(
        "La transición de estado solicitada no está permitida",
        400,
      );
    }

    // Fechas de resolución y cierre.
    const now = new Date();

    const resolvedAt =
      newStatus === "RESOLVED"
        ? now
        : isReopening
          ? null
          : existingTicket.resolved_at;

    const closedAt =
      newStatus === "CLOSED"
        ? now
        : isReopening
          ? null
          : existingTicket.closed_at;

    // Actualización condicional para evitar sobrescribir
    // cambios realizados simultáneamente por otro usuario.
    const updateResult = await tx.tickets.updateMany({
      where: {
        id,
        status: currentStatus,
      },
      data: {
        status: newStatus,
        resolved_at: resolvedAt,
        closed_at: closedAt,
      },
    });

    if (updateResult.count === 0) {
      throw new AppError(
        "El ticket fue modificado por otro usuario. Actualiza la información e intenta nuevamente",
        409,
      );
    }

    // Obtener el ticket actualizado.
    const updatedTicket = await tx.tickets.findUnique({
      where: { id },
      include: ticketRelations,
    });

    if (!updatedTicket) {
      throw new AppError("No se pudo recuperar el ticket actualizado", 500);
    }

    // Registrar el cambio sin eliminar registros anteriores.
    await tx.ticket_history.create({
      data: {
        ticket_id: id,
        user_id: BigInt(user.id),
        previous_status: currentStatus,
        new_status: newStatus,
        note: data.note ?? null,
      },
    });

    return serializeTicket(updatedTicket);
  });
}




// Cambiar prioridad.
export async function updateTicketPriority(
  id: bigint,
  data: UpdateTicketPriorityInput,
) {
  const existingTicket = await prisma.tickets.findUnique({
    where: { id },
  });

  if (!existingTicket) {
    throw new AppError("Ticket no encontrado", 404);
  }

  const ticket = await prisma.tickets.update({
    where: { id },
    data: {
      priority: data.priority,
    },
    include: ticketRelations,
  });

  return serializeTicket(ticket);
}
