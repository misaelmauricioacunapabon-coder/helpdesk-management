import { Router } from "express";

import { login, register ,getCurrentUser} from "./auth.controller.js";
import { validateBody } from "../../middlewares/validate.middleware.js";
import { loginSchema, registerSchema } from "./auth.schema.js";

import { authenticate } from "../../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", validateBody(registerSchema), register);
router.post("/login", validateBody(loginSchema), login);
router.get("/me", authenticate, getCurrentUser);

export default router;