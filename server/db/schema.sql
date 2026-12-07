DROP TABLE IF EXISTS cards;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'moderator'))
);

CREATE TABLE cards (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL CHECK (btrim(title) <> ''),
  is_done BOOLEAN NOT NULL DEFAULT false,
  owner_id INTEGER NOT NULL REFERENCES users(id)
);
