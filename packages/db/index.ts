import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

console.log("DB connected");
console.log("Database URL:", process.env.DATABASE_URL);