
import { Router } from "express";

import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/authorize.middleware.js";

import {
  validateBody,
  validateQuery,
  validateParams,
} from "../../middlewares/validate.middleware.js";

import {
  ticketIdSchema,
  createTicketSchema,
  updateTicketSchema,
  assignTechnicianSchema,
  updateTicketStatusSchema,
  updateTicketPrioritySchema,
  ticketsQuerySchema,
} from "./tickets.schema.js";

import * as ticketController from "./tickets.controller.js";

const router = Router();

// Todas las rutas requieren autenticación.
router.use(authenticate);

// Crear ticket: solamente CLIENT.
router.post(
  "/",
  authorize("CLIENT"),
  validateBody(createTicketSchema),
  ticketController.createTicket,
);

// Listar tickets: el servicio filtra según el rol.
router.get(
  "/",
  validateQuery(ticketsQuerySchema),
  ticketController.getTickets,
);

// Asignar técnico: solamente ADMIN.
router.patch(
  "/:id/assign",
  authorize("ADMIN"),
  validateParams(ticketIdSchema),
  validateBody(assignTechnicianSchema),
  ticketController.assignTechnician,
);

// Cambiar estado: ADMIN o TECHNICIAN.
// El servicio comprueba que el técnico tenga asignado el ticket.
router.patch(
  "/:id/status",
  validateParams(ticketIdSchema),
  validateBody(updateTicketStatusSchema),
  ticketController.updateTicketStatus,
);

// Cambiar prioridad: solamente ADMIN.
router.patch(
  "/:id/priority",
  authorize("ADMIN"),
  validateParams(ticketIdSchema),
  validateBody(updateTicketPrioritySchema),
  ticketController.updateTicketPriority,
);

// Actualizar información.
router.patch(
  "/:id",
  validateParams(ticketIdSchema),
  validateBody(updateTicketSchema),
  ticketController.updateTicket,
);

// Consultar un ticket.
router.get(
  "/:id",
  validateParams(ticketIdSchema),
  ticketController.getTicket,
);

export default router;
