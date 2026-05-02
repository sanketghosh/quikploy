import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: "../../.env",
});

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";

declare global {
  var prismaGlobal: PrismaClient | undefined;
}

function createPrisma() {
  const DATABASE_URL = process.env.DATABASE_URL;

  if (!DATABASE_URL) {
    throw new Error("DATABASE_URL missing");
  }

  const adapter = new PrismaPg({
    connectionString: DATABASE_URL,
  });

  return new PrismaClient({
    adapter,
  });
}

export const prisma = global.prismaGlobal ?? createPrisma();

if (process.env.NODE_ENV !== "production") {
  global.prismaGlobal = prisma;
}
/* import "dotenv/config";
import { PrismaClient } from "./generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

export const prisma = new PrismaClient({ adapter }); */
