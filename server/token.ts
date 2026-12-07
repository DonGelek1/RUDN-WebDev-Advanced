import jwt from "jsonwebtoken";
import type { SessionUser } from "./types/user.ts";

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret || Buffer.byteLength(jwtSecret) < 32) {
  throw new Error("Для JWT_SECRET нужна строка длиной не меньше 32 байт");
}
const secret: string = jwtSecret;

export function createToken(user: SessionUser): string {
  return jwt.sign({ role: user.role }, secret, {
    algorithm: "HS256",
    subject: String(user.id),
    expiresIn: "2h",
  });
}

export function readToken(token: string): SessionUser | null {
  try {
    const payload = jwt.verify(token, secret, { algorithms: ["HS256"] });
    if (typeof payload === "string" || typeof payload.sub !== "string" || !/^[1-9]\d*$/.test(payload.sub)) {
      return null;
    }
    const id = Number(payload.sub);
    if (!Number.isSafeInteger(id) || (payload.role !== "user" && payload.role !== "moderator")) {
      return null;
    }
    return { id, role: payload.role };
  } catch {
    return null;
  }
}
