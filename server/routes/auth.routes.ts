import { Router } from "express";
import * as auth from "../controllers/auth.controller.ts";
import { validateCredentials } from "../middleware/validateCredentials.ts";

export const authRouter = Router();

authRouter.post("/register", validateCredentials, auth.register);
authRouter.post("/login", auth.login);
authRouter.post("/logout", auth.logout);
