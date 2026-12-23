import { prisma } from "../../config/prisma.js";

const STATUSES = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"] as const;
const PRIORITIES = ["LOW", "MEDIUM", "HIGH", "CRITICAL"] as const;

export const getStats = async () => {
  const [total, byStatus, byPriority, byCategory, unassigned, byTechnician] =
    await Promise.all([
      prisma.tickets.count(),
      prisma.tickets.groupBy({ by: ["status"], _count: { _all: true } }),
      prisma.tickets.groupBy({ by: ["priority"], _count: { _all: true } }),
      prisma.tickets.groupBy({ by: ["category_id"], _count: { _all: true } }),
      // Sin técnico y todavía sin cerrar.
      prisma.tickets.count({
        where: { technician_id: null, status: { not: "CLOSED" } },
      }),
      // Carga de trabajo: tickets abiertos o en progreso por técnico.
      prisma.tickets.groupBy({
        by: ["technician_id"],
        where: {
          technician_id: { not: null },
          status: { in: ["OPEN", "IN_PROGRESS"] },
        },
        _count: { _all: true },
      }),
    ]);

  const statusCounts = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  for (const row of byStatus) statusCounts[row.status] = row._count._all;

  const priorityCounts = Object.fromEntries(PRIORITIES.map((p) => [p, 0]));
  for (const row of byPriority) priorityCounts[row.priority] = row._count._all;

  const categories = await prisma.categories.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });
  const categoryTotals = new Map(
    byCategory.map((row) => [row.category_id, row._count._all]),
  );

  const technicianIds = byTechnician.flatMap((row) =>
    row.technician_id !== null ? [row.technician_id] : [],
  );
  const technicians = await prisma.users.findMany({
    where: { id: { in: technicianIds } },
    select: { id: true, full_name: true },
  });
  const technicianNames = new Map(technicians.map((t) => [t.id, t.full_name]));

  return {
    total,
    unassigned,
    byStatus: statusCounts,
    byPriority: priorityCounts,
    byCategory: categories.map((c) => ({
      id: c.id,
      name: c.name,
      total: categoryTotals.get(c.id) ?? 0,
    })),
    technicianWorkload: byTechnician.flatMap((row) =>
      row.technician_id !== null
        ? [{
            id: row.technician_id.toString(),
            full_name: technicianNames.get(row.technician_id) ?? "Desconocido",
            active_tickets: row._count._all,
          }]
        : [],
    ),
  };
};