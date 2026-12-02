// Lets a request through only if it carries a valid login token.
// The one exception is the login request itself.
import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) throw new Error("JWT_SECRET is missing in .env");

export function checkLogin(req: Request, res: Response, next: NextFunction) {
  // Never trust an admin id sent by the browser; only this gateway sets it.
  delete req.headers["x-admin-id"];

  // This runs under /api, so the path here is without the /api prefix.
  if (req.method === "POST" && req.path === "/auth/login") {
    next();
    return;
  }

  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token) {
    res.status(401).json({ error: "Please log in" });
    return;
  }

  try {
    const { adminId } = jwt.verify(token, jwtSecret!) as { adminId: number };
    req.headers["x-admin-id"] = String(adminId);
    next();
  } catch {
    res.status(401).json({ error: "Your login has expired. Please log in again." });
  }
}
