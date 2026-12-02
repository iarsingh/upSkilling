// Database client for the order service.
import { PrismaClient } from "./generated/prisma";

export const db = new PrismaClient();
