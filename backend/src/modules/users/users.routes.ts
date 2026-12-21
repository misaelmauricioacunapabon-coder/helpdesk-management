import { Router } from "express";

import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/authorize.middleware.js";
import { validateQuery } from "../../middlewares/validate.middleware.js";

import { getUsers } from "./users.controller.js";
import { usersQuerySchema } from "./user.schema.js";

const router = Router();

router.get(
  "/",
  authenticate,
  authorize("ADMIN"),
  validateQuery(usersQuerySchema),
  getUsers,
);

export default router;