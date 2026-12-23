import { z } from "zod";

export const usersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  role: z.enum(["ADMIN", "TECHNICIAN", "CLIENT"]).optional(),
});

export type UsersQuery = z.infer<typeof usersQuerySchema>;

const bigIntIdSchema = z
  .string()
  .regex(/^[1-9]\d*$/, "Identificador inválido")
  .transform((value) => BigInt(value));

export const userIdSchema = z.object({ id: bigIntIdSchema });

export const createUserSchema = z.object({
  full_name: z.string().trim().min(3).max(100),
  email: z.string().trim().email().max(150),
  password: z.string().min(8).max(72),
  phone: z.string().trim().max(20).optional(),
  role: z.enum(["TECHNICIAN", "CLIENT"]).default("TECHNICIAN"),
});

export const updateUserStatusSchema = z.object({
  is_active: z.boolean(),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserStatusInput = z.infer<typeof updateUserStatusSchema>;
export type UserIdParams = z.infer<typeof userIdSchema>;