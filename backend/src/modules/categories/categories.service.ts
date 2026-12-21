import { prisma } from "../../config/prisma.js";
import { AppError } from "../../utils/app-error.js";

import type {
  CreateCategoryInput,
  UpdateCategoryInput,
  UpdateCategoryStatusInput,
} from "./categories.schema.js";

export const getAllCategories = async () => {
  return prisma.categories.findMany({
    orderBy: {
      name: "asc",
    },
  });
};

export const getCategoryById = async (id: number) => {
  const category = await prisma.categories.findUnique({
    where: { id },
  });

  if (!category) {
    throw new AppError("Categoría no encontrada", 404);
  }

  return category;
};

export const createCategory = async (
  data: CreateCategoryInput,
) => {
  try {
    return await prisma.categories.create({
      data: {
        name: data.name,
        description: data.description ?? null,
      },
    });
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      throw new AppError("Ya existe una categoría con ese nombre", 409);
    }

    throw error;
  }
};

export const updateCategory = async (
  id: number,
  data: UpdateCategoryInput,
) => {
  try {
    return await prisma.categories.update({
      where: { id },
      data,
    });
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2025"
    ) {
      throw new AppError("Categoría no encontrada", 404);
    }

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      throw new AppError("Ya existe una categoría con ese nombre", 409);
    }

    throw error;
  }
};

export const updateCategoryStatus = async (
  id: number,
  data: UpdateCategoryStatusInput,
) => {
  try {
    return await prisma.categories.update({
      where: { id },
      data: {
        is_active: data.is_active,
      },
    });
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2025"
    ) {
      throw new AppError("Categoría no encontrada", 404);
    }

    throw error;
  }
};