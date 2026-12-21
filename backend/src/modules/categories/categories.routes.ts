import { Router } from "express";

import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/authorize.middleware.js";

import {
  validateBody,
  validateParams,
} from "../../middlewares/validate.middleware.js";

import {
  categoryIdSchema,
  createCategorySchema,
  updateCategorySchema,
  updateCategoryStatusSchema,
} from "./categories.schema.js";

import {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  changeCategoryStatus,
} from "./categories.controller.js";

const router = Router();

router.use(authenticate);

// Consultas: usuarios autenticados
router.get("/", getCategories);

router.get(
  "/:id",
  validateParams(categoryIdSchema),
  getCategory,
);

// Administración: solamente ADMIN
router.post(
  "/",
  authorize("ADMIN"),
  validateBody(createCategorySchema),
  createCategory,
);

router.put(
  "/:id",
  authorize("ADMIN"),
  validateParams(categoryIdSchema),
  validateBody(updateCategorySchema),
  updateCategory,
);

router.patch(
  "/:id/status",
  authorize("ADMIN"),
  validateParams(categoryIdSchema),
  validateBody(updateCategoryStatusSchema),
  changeCategoryStatus,
);

export default router;