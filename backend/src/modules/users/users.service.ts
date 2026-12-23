import { prisma } from "../../config/prisma.js";
import type { UsersQuery } from "./user.schema.js";
import bcrypt from "bcrypt";
import { AppError } from "../../utils/app-error.js";
import type { CreateUserInput } from "./user.schema.js";

export const getAllUsers = async ({ page, limit, role }: UsersQuery) => {
  const skip = (page - 1) * limit;
  const where = role ? { roles: { name: role } } : {};

  const [users, total] = await Promise.all([
    prisma.users.findMany({
      where,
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

    prisma.users.count({ where }),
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


//users gesiton
const userSelect = {
  id: true,
  full_name: true,
  email: true,
  phone: true,
  is_active: true,
  created_at: true,
  roles: { select: { name: true } },
} as const;

export const createUser = async (input: CreateUserInput) => {
  const email = input.email.toLowerCase();

  const existing = await prisma.users.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existing) {
    throw new AppError("El correo electrónico ya está registrado", 409);
  }

  const role = await prisma.roles.findUnique({
    where: { name: input.role },
    select: { id: true },
  });

  if (!role) {
    throw new Error(`No existe el rol ${input.role} en la base de datos`);
  }

  const user = await prisma.users.create({
    data: {
      full_name: input.full_name,
      email,
      password_hash: await bcrypt.hash(input.password, 12),
      phone: input.phone || null,
      roles: { connect: { id: role.id } },
    },
    select: userSelect,
  });

  return { ...user, id: user.id.toString() };
};

export const updateUserStatus = async (
  id: bigint,
  isActive: boolean,
  currentUserId: string,
) => {
  if (!isActive && id === BigInt(currentUserId)) {
    throw new AppError("No puedes desactivar tu propia cuenta", 400);
  }

  try {
    const user = await prisma.users.update({
      where: { id },
      data: { is_active: isActive },
      select: userSelect,
    });

    return { ...user, id: user.id.toString() };
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2025"
    ) {
      throw new AppError("Usuario no encontrado", 404);
    }
    throw error;
  }
};