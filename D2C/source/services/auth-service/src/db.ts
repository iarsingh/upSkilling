// Database client for the auth service.
import { PrismaClient } from "./generated/prisma";

export const db = new PrismaClient();
