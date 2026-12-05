import { pool } from "../db/pool.ts";
import type { User } from "../types/user.ts";

export async function createUser(email: string, passwordHash: string): Promise<User | null> {
  try {
    const result = await pool.query<User>(
      "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email, role",
      [email, passwordHash],
    );
    return result.rows[0];
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "23505") {
      return null;
    }
    throw error;
  }
}
