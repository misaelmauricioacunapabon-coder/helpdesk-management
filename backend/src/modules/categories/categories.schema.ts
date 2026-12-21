import { z } from "zod";

export const categoryIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const createCategorySchema = z.object({
  name: z.string().trim().min(3).max(80),
  description: z.string().trim().max(255).optional(),
});

export const updateCategorySchema = z.object({
  name: z.string().trim().min(3).max(80).optional(),
  description: z.string().trim().max(255).nullable().optional(),
});

export const updateCategoryStatusSchema = z.object({
  is_active: z.boolean(),
});

export type CreateCategoryInput = z.infer<
  typeof createCategorySchema
>;

export type UpdateCategoryInput = z.infer<
  typeof updateCategorySchema
>;

export type UpdateCategoryStatusInput = z.infer<
  typeof updateCategoryStatusSchema
>;