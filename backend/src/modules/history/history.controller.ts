
import type { RequestHandler } from "express";

import type { AuthenticatedUser } from "../../type/auth.js";
import type { TicketIdParams } from "../tickets/tickets.schema.js";

import * as historyService from "./history.service.js";

export const getTicketHistory: RequestHandler = async (_req, res) => {
  const { id } = res.locals.validatedParams as TicketIdParams;

  const user = res.locals.authenticatedUser as AuthenticatedUser;

  const history = await historyService.getTicketHistory(id, user);

  res.status(200).json({
    success: true,
    message: "Historial obtenido correctamente",
    data: history,
  });
};
