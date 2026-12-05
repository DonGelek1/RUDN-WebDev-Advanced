import type { Request, Response } from "express";
import * as auth from "../services/auth.service.ts";

export async function register(req: Request, res: Response) {
  const user = await auth.register(req.body.email, req.body.password);
  if (!user) {
    res.status(409).json({ error: "Этот адрес уже зарегистрирован" });
    return;
  }
  res.status(201).json(user);
}
