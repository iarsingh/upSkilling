// URL → handler mapping for the auth service.
import { Router } from "express";
import { getMe, login } from "./handlers/admins";

export const routes = Router();

routes.post("/auth/login", login);
routes.get("/auth/me", getMe);
