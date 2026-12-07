export type Role = "user" | "moderator";

export type User = {
  id: number;
  email: string;
  role: Role;
};

export type SessionUser = Pick<User, "id" | "role">;
