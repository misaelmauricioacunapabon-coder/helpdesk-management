
import { z } from "zod";

// Enumeraciones de tickets
const ticketStatusSchema = z.enum([
  "OPEN",
  "IN_PROGRESS",
  "RESOLVED",
  "CLOSED",
]);

const ticketPrioritySchema = z.enum([
  "LOW",
  "MEDIUM",
  "HIGH",
  "CRITICAL",
]);

// Validación de identificadores BigInt
const bigIntIdSchema = z
  .string()
  .regex(/^[1-9]\d*$/, "Identificador inválido")
  .transform((value) => BigInt(value));

// ID del ticket
export const ticketIdSchema = z.object({
  id: bigIntIdSchema,
});

// Crear ticket
export const createTicketSchema = z.object({
  title: z.string().trim().min(5).max(150),

  description: z.string().trim().min(10),

  category_id: z.coerce.number().int().positive(),
});

// Actualizar información del ticket
export const updateTicketSchema = z.object({
  title: z.string().trim().min(5).max(150).optional(),

  description: z.string().trim().min(10).optional(),

  category_id: z.coerce.number().int().positive().optional(),
}).refine(
  (data) => Object.keys(data).length > 0,
  {
    message: "Debes proporcionar al menos un campo para actualizar",
  },
);

// Asignar o retirar un técnico
export const assignTechnicianSchema = z.object({
  technician_id: z
    .union([
      z.string().regex(/^[1-9]\d*$/),
      z.number().int().positive(),
    ])
    .transform((value) => BigInt(value))
    .nullable(),
});

// Cambiar estado
export const updateTicketStatusSchema = z.object({
  status: ticketStatusSchema,

  note: z.string().trim().max(500).optional(),
});

// Cambiar prioridad
export const updateTicketPrioritySchema = z.object({
  priority: ticketPrioritySchema,
});

// Filtros y paginación
export const ticketsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),

  limit: z.coerce.number().int().min(1).max(100).default(10),

  status: ticketStatusSchema.optional(),

  priority: ticketPrioritySchema.optional(),

  category_id: z.coerce.number().int().positive().optional(),
});

// Tipos TypeScript
export type CreateTicketInput = z.infer<
  typeof createTicketSchema
>;

export type UpdateTicketInput = z.infer<
  typeof updateTicketSchema
>;

export type AssignTechnicianInput = z.infer<
  typeof assignTechnicianSchema
>;

export type UpdateTicketStatusInput = z.infer<
  typeof updateTicketStatusSchema
>;

export type UpdateTicketPriorityInput = z.infer<
  typeof updateTicketPrioritySchema
>;

export type TicketsQuery = z.infer<
  typeof ticketsQuerySchema
>;

export type TicketIdParams = z.infer<
  typeof ticketIdSchema
>;
