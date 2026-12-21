
import "dotenv/config";

import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client.js";

// Obtener la configuración de conexión desde .env
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL no está definida en el archivo .env");
}

// Interpretar la URL de conexión de MySQL
const dbUrl = new URL(databaseUrl);

// Crear el adaptador para MySQL
const adapter = new PrismaMariaDb({
  host: dbUrl.hostname,
  port: Number(dbUrl.port || 3306),
  user: decodeURIComponent(dbUrl.username),
  password: decodeURIComponent(dbUrl.password),
  database: decodeURIComponent(dbUrl.pathname.replace(/^\/+/, "")),
  connectionLimit: 5,
});

// Crear una instancia reutilizable de Prisma
export const prisma = new PrismaClient({
  adapter,
});
