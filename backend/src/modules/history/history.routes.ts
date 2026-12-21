
import { Router } from "express";

import { authenticate } from "../../middlewares/auth.middleware.js";
import { validateParams } from "../../middlewares/validate.middleware.js";

import { ticketIdSchema } from "../tickets/tickets.schema.js";

import * as historyController from "./history.controller.js";

const router = Router();

router.use(authenticate);

router.get(
  "/:id/history",
  validateParams(ticketIdSchema),
  historyController.getTicketHistory,
);

export default router;
