import type { NextFunction, Request, Response } from "express";

export function validateCredentials(req: Request, res: Response, next: NextFunction) {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    res.status(400).json({ error: "Проверьте почту" });
    return;
  }
  if (typeof password !== "string" || password.length < 8 || Buffer.byteLength(password) > 72) {
    res.status(400).json({ error: "Пароль должен содержать от 8 символов и занимать до 72 байт" });
    return;
  }
  next();
}
