import type { CookieOptions, Request, Response } from "express";
import * as auth from "../services/auth.service.ts";

export async function register(req: Request, res: Response) {
  const user = await auth.register(req.body.email, req.body.password);
  if (!user) {
    res.status(409).json({ error: "Этот адрес уже зарегистрирован" });
    return;
  }
  res.status(201).json(user);
}

const cookieOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export async function login(req: Request, res: Response) {
  const { email, password } = req.body ?? {};
  const session = typeof email === "string" && typeof password === "string"
    ? await auth.login(email, password)
    : null;
  if (!session) {
    res.status(401).json({ error: "Неверная почта или пароль" });
    return;
  }
  res.cookie("token", session.token, { ...cookieOptions, maxAge: 2 * 60 * 60 * 1000 });
  res.status(200).json(session.user);
}

export function logout(_req: Request, res: Response) {
  res.clearCookie("token", cookieOptions);
  res.sendStatus(204);
}
