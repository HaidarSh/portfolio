import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { atelierPg?: PrismaClient };

export const prisma =
  globalForPrisma.atelierPg ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.atelierPg = prisma;
}
