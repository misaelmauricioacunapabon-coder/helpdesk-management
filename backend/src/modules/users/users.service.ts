import { prisma } from "../../config/prisma.js";
import type { UsersQuery } from "./user.schema.js";

export const getAllUsers = async ({ page, limit }: UsersQuery) => {
  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    prisma.users.findMany({
      skip,
      take: limit,
      select: {
        id: true,
        full_name: true,
        email: true,
        phone: true,
        is_active: true,
        created_at: true,
        roles: {
          select: {
            name: true,
          },
        },
      },
      orderBy: {
        id: "asc",
      },
    }),

    prisma.users.count(),
  ]);

  return {
    users: users.map((user) => ({
      ...user,
      id: user.id.toString(),
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};