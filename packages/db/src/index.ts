// Shared, typed Prisma client for the whole project.
//
// apps/web and apps/worker both import from here:
//   import { prisma } from "@uptime-monitor/db";
//
// This ensures both processes use the exact same generated types for
// User, Monitor, Check, Incident, StatusPage.

import { PrismaClient } from "../generated/client/index.js";

// In dev, Next.js hot-reloads modules, which would otherwise create a new
// PrismaClient (and a new DB connection pool) on every reload. We cache the
// instance on `globalThis` to avoid exhausting Neon's connection limit.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export * from "../generated/client/index.js";
