import bcrypt from "bcryptjs";
import { createUser } from "../repositories/users.repository.ts";

export async function register(email: string, password: string) {
  const passwordHash = await bcrypt.hash(password, 10);
  return createUser(email.trim().toLowerCase(), passwordHash);
}
