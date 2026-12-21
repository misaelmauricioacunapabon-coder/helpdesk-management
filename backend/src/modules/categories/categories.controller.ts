import type { RequestHandler } from "express";

import type {
  CreateCategoryInput,
  UpdateCategoryInput,
  UpdateCategoryStatusInput,
} from "./categories.schema.js";

import * as categoryService from "./categories.service.js";

interface CategoryIdParams {
  id: number;
}

export const getCategories: RequestHandler = async (
  _req,
  res,
) => {
  const categories = await categoryService.getAllCategories();

  res.status(200).json({
    success: true,
    message: "Categorías obtenidas correctamente",
    data: categories,
  });
};

export const getCategory: RequestHandler = async (
  _req,
  res,
) => {
  const { id } = res.locals.validatedParams as CategoryIdParams;

  const category = await categoryService.getCategoryById(id);

  res.status(200).json({
    success: true,
    message: "Categoría obtenida correctamente",
    data: category,
  });
};

export const createCategory: RequestHandler = async (
  _req,
  res,
) => {
  const data = res.locals.validatedBody as CreateCategoryInput;

  const category = await categoryService.createCategory(data);

  res.status(201).json({
    success: true,
    message: "Categoría creada correctamente",
    data: category,
  });
};

export const updateCategory: RequestHandler = async (
  _req,
  res,
) => {
  const { id } = res.locals.validatedParams as CategoryIdParams;
  const data = res.locals.validatedBody as UpdateCategoryInput;

  const category = await categoryService.updateCategory(id, data);

  res.status(200).json({
    success: true,
    message: "Categoría actualizada correctamente",
    data: category,
  });
};

export const changeCategoryStatus: RequestHandler = async (
  _req,
  res,
) => {
  const { id } = res.locals.validatedParams as CategoryIdParams;
  const data = res.locals.validatedBody as UpdateCategoryStatusInput;

  const category = await categoryService.updateCategoryStatus(id, data);

  res.status(200).json({
    success: true,
    message: "Estado de categoría actualizado correctamente",
    data: category,
  });
};