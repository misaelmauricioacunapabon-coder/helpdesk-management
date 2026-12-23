import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/authorize.middleware.js";
import { getStatistics } from "./stats.controller.js";

const router = Router();

router.get("/", authenticate, authorize("ADMIN"), getStatistics);

export default router;