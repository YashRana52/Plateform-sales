import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = global.prisma || new PrismaClient(); // No adapter here

if (process.env.NODE_ENV === "development") global.prisma = prisma;

export default prisma;
