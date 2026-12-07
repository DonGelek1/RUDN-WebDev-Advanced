import type { NextFunction, Request, Response } from "express";
import { readToken } from "../token.ts";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.token;
  const user = typeof token === "string" ? readToken(token) : null;
  if (!user) {
    res.status(401).json({ error: "Сначала войдите" });
    return;
  }
  res.locals.user = user;
  next();
}
