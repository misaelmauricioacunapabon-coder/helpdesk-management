import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/authorize.middleware.js";

//import users
import { Router } from "express";

import {
  validateBody,
  validateParams,
  validateQuery,
} from "../../middlewares/validate.middleware.js";

import { changeUserStatus, createUser, getUsers } from "./users.controller.js";
import {
  createUserSchema,
  updateUserStatusSchema,
  userIdSchema,
  usersQuerySchema,
} from "./user.schema.js";




const router = Router();

router.get(
  "/",
  authenticate,
  authorize("ADMIN"),
  validateQuery(usersQuerySchema),
  getUsers,
);


router.use(authenticate, authorize("ADMIN"));

router.get("/", validateQuery(usersQuerySchema), getUsers);
router.post("/", validateBody(createUserSchema), createUser);
router.patch(
  "/:id/status",
  validateParams(userIdSchema),
  validateBody(updateUserStatusSchema),
  changeUserStatus,
);


export default router;