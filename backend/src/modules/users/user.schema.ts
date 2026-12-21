import { z } from "zod";

export const usersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export type UsersQuery = z.infer<typeof usersQuerySchema>;