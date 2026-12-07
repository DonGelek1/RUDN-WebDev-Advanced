import bcrypt from "bcryptjs";
import { createUser, findByEmailWithHash } from "../repositories/users.repository.ts";

import { createToken } from "../token.ts";

export async function register(email: string, password: string) {
  const passwordHash = await bcrypt.hash(password, 10);
  return createUser(email.trim().toLowerCase(), passwordHash);
}

export async function login(email: string, password: string) {
  const row = await findByEmailWithHash(email.trim().toLowerCase());
  if (!row || Buffer.byteLength(password) > 72 || !await bcrypt.compare(password, row.password_hash)) {
    return null;
  }
  const user = { id: row.id, email: row.email, role: row.role };
  return { token: createToken(user), user };
}
