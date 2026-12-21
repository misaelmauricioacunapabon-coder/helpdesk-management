import bcrypt from "bcrypt";
import jwt, { type SignOptions } from "jsonwebtoken";

import { prisma } from "../../config/prisma.js";
import { AppError } from "../../utils/app-error.js";
import type { LoginInput, RegisterInput } from "./auth.schema.js";

const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET no está configurada");
  }

  return secret;
};

const generateToken = (user: {
  id: bigint;
  role: string;
}) => {
  const expiresIn = (process.env.JWT_EXPIRES_IN ?? "1d") as SignOptions["expiresIn"];

  return jwt.sign(
    { role: user.role },
    getJwtSecret(),
    {
      subject: user.id.toString(),
      expiresIn,
    },
  );
};

export const registerUser = async (input: RegisterInput) => {
  const email = input.email.toLowerCase();

  const existingUser = await prisma.users.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existingUser) {
    throw new AppError("El correo electrónico ya está registrado", 409);
  }

  const clientRole = await prisma.roles.findUnique({
    where: { name: "CLIENT" },
    select: { id: true },
  });

  if (!clientRole) {
    throw new Error("No existe el rol CLIENT en la base de datos");
  }

  const passwordHash = await bcrypt.hash(input.password, 12);

  const user = await prisma.users.create({
    data: {
      full_name: input.full_name,
      email,
      password_hash: passwordHash,
      phone: input.phone || null,
      roles: {
        connect: { id: clientRole.id },
      },
    },
    select: {
      id: true,
      full_name: true,
      email: true,
      phone: true,
      is_active: true,
      roles: {
        select: {
          name: true,
        },
      },
    },
  });

  const token = generateToken({
    id: user.id,
    role: user.roles.name,
  });

  return {
    user: {
      ...user,
      id: user.id.toString(),
    },
    token,
  };
};

export const loginUser = async (input: LoginInput) => {
  const email = input.email.toLowerCase();

  const user = await prisma.users.findUnique({
    where: { email },
    select: {
      id: true,
      full_name: true,
      email: true,
      password_hash: true,
      is_active: true,
      roles: {
        select: {
          name: true,
        },
      },
    },
  });

  if (!user) {
    throw new AppError("Credenciales incorrectas", 401);
  }

  if (!user.is_active) {
    throw new AppError("La cuenta está desactivada", 403);
  }

  const passwordMatches = await bcrypt.compare(
    input.password,
    user.password_hash,
  );

  if (!passwordMatches) {
    throw new AppError("Credenciales incorrectas", 401);
  }

  const token = generateToken({
    id: user.id,
    role: user.roles.name,
  });

  return {
    user: {
      id: user.id.toString(),
      full_name: user.full_name,
      email: user.email,
      role: user.roles.name,
    },
    token,
  };
};