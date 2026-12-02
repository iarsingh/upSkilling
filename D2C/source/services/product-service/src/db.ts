// Database client for the product service.
import { PrismaClient } from "./generated/prisma";

export const db = new PrismaClient();
