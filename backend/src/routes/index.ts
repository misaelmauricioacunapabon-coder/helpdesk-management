
import { Router } from "express";
import usersRoutes from "../modules/users/users.routes.js";
import authRoutes from "../modules/auth/auth.routes.js";
import categoriesRoutes from "../modules/categories/categories.routes.js";
import ticketsRoutes from "../modules/tickets/tickets.routes.js";
import commentsRoutes from "../modules/comments/comments.routes.js";
import historyRoutes from "../modules/history/history.routes.js";
import statsRoutes from "../modules/stats/stats.routes.js";
const router = Router();

router.use("/users", usersRoutes);
router.use("/auth", authRoutes);
router.use("/categories", categoriesRoutes);
// Comentarios asociados a tickets.
router.use("/tickets/:id/comments", commentsRoutes);
router.use("/tickets", ticketsRoutes);
router.use("/tickets", historyRoutes);

router.use("/stats", statsRoutes);
export default router;
