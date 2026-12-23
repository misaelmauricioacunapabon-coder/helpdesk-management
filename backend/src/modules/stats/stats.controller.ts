import type { RequestHandler } from "express";
import { getStats } from "./stats.service.js";

export const getStatistics: RequestHandler = async (_req, res) => {
  const data = await getStats();

  res.status(200).json({
    success: true,
    message: "Estadísticas obtenidas correctamente",
    data,
  });
};