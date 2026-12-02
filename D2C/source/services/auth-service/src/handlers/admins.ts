// Admin login and "who am I" for the admin app.
import bcrypt from "bcryptjs";
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { db } from "../db";

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) throw new Error("JWT_SECRET is missing in .env");

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Enter your password"),
});

export async function login(req: Request, res: Response) {
  const input = loginSchema.safeParse(req.body);
  if (!input.success) {
    res.status(400).json({ error: input.error.issues[0].message });
    return;
  }

  const admin = await db.admin.findUnique({ where: { email: input.data.email.toLowerCase() } });
  const passwordMatches = admin && (await bcrypt.compare(input.data.password, admin.passwordHash));
  // Same message for unknown email and wrong password, so emails can't be guessed.
  if (!admin || !passwordMatches) {
    res.status(401).json({ error: "Wrong email or password" });
    return;
  }

  const token = jwt.sign({ adminId: admin.id }, jwtSecret!, { expiresIn: "7d" });
  res.json({ token, admin: { id: admin.id, name: admin.name, email: admin.email } });
}

// The gateway checks the token and passes the admin's id in the x-admin-id header.
export async function getMe(req: Request, res: Response) {
  const adminId = Number(req.header("x-admin-id"));
  if (!Number.isInteger(adminId)) {
    res.status(401).json({ error: "Not logged in" });
    return;
  }
  const admin = await db.admin.findUnique({ where: { id: adminId } });
  if (!admin) {
    res.status(404).json({ error: "Admin not found" });
    return;
  }
  res.json({ id: admin.id, name: admin.name, email: admin.email });
}
