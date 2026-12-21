
import type { RequestHandler } from "express";

import type { AuthenticatedUser } from "../../type/auth.js";

import type {
  CreateTicketInput,
  UpdateTicketInput,
  AssignTechnicianInput,
  UpdateTicketStatusInput,
  UpdateTicketPriorityInput,
  TicketsQuery,
  TicketIdParams,
} from "./tickets.schema.js";

import * as ticketService from "./tickets.service.js";

function getAuthenticatedUser(res: Parameters<RequestHandler>[1]) {
  return res.locals.authenticatedUser as AuthenticatedUser;
}

// GET /tickets
export const getTickets: RequestHandler = async (_req, res) => {
  const filters = res.locals.validatedQuery as TicketsQuery;
  const user = getAuthenticatedUser(res);

  const result = await ticketService.getTickets(filters, user);

  res.status(200).json({
    success: true,
    message: "Tickets obtenidos correctamente",
    data: result.data,
    pagination: result.pagination,
  });
};

// GET /tickets/:id
export const getTicket: RequestHandler = async (_req, res) => {
  const { id } = res.locals.validatedParams as TicketIdParams;
  const user = getAuthenticatedUser(res);

  const ticket = await ticketService.getTicketById(id, user);

  res.status(200).json({
    success: true,
    message: "Ticket obtenido correctamente",
    data: ticket,
  });
};

// POST /tickets
export const createTicket: RequestHandler = async (_req, res) => {
  const data = res.locals.validatedBody as CreateTicketInput;
  const user = getAuthenticatedUser(res);

  const ticket = await ticketService.createTicket(data, user);

  res.status(201).json({
    success: true,
    message: "Ticket creado correctamente",
    data: ticket,
  });
};

// PATCH /tickets/:id
export const updateTicket: RequestHandler = async (_req, res) => {
  const { id } = res.locals.validatedParams as TicketIdParams;
  const data = res.locals.validatedBody as UpdateTicketInput;
  const user = getAuthenticatedUser(res);

  const ticket = await ticketService.updateTicket(id, data, user);

  res.status(200).json({
    success: true,
    message: "Ticket actualizado correctamente",
    data: ticket,
  });
};

// PATCH /tickets/:id/assign
export const assignTechnician: RequestHandler = async (_req, res) => {
  const { id } = res.locals.validatedParams as TicketIdParams;
  const data = res.locals.validatedBody as AssignTechnicianInput;

  const ticket = await ticketService.assignTechnician(id, data);

  res.status(200).json({
    success: true,
    message: "Técnico asignado correctamente",
    data: ticket,
  });
};

// PATCH /tickets/:id/status
export const updateTicketStatus: RequestHandler = async (_req, res) => {
  const { id } = res.locals.validatedParams as TicketIdParams;
  const data = res.locals.validatedBody as UpdateTicketStatusInput;
  const user = getAuthenticatedUser(res);

  const ticket = await ticketService.updateTicketStatus(id, data, user);

  res.status(200).json({
    success: true,
    message: "Estado del ticket actualizado correctamente",
    data: ticket,
  });
};

// PATCH /tickets/:id/priority
export const updateTicketPriority: RequestHandler = async (_req, res) => {
  const { id } = res.locals.validatedParams as TicketIdParams;
  const data = res.locals.validatedBody as UpdateTicketPriorityInput;

  const ticket = await ticketService.updateTicketPriority(id, data);

  res.status(200).json({
    success: true,
    message: "Prioridad del ticket actualizada correctamente",
    data: ticket,
  });
};
