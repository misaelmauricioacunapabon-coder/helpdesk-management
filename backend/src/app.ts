
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import apiRoutes from "./routes/index.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { errorMiddleware } from "./middlewares/error.midleware.js";

const app = express();

// Middlewares globales
app.use(helmet());

app.use(
  cors({
    origin: process.env.FRONTEND_URL ?? "http://localhost:4200"
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

// Ruta de comprobación
app.get("/api/v1/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "HelpDesk API funcionando correctamente",
    timestamp: new Date().toISOString()
  });
});

// Rutas de la API
app.use("/api/v1", apiRoutes);

// Middleware para rutas inexistentes
app.use(notFoundMiddleware);

// Middleware centralizado de errores
app.use(errorMiddleware);

export default app;
