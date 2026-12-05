INSERT INTO users (email, password_hash, role) VALUES
  ('anna@example.com', '$2b$10$lBLo.mmxREpdDBMysQfkGeKaGFkU9Bt2Q9hCCloROoiNIhlxWsRmi', 'user'),
  ('boris@example.com', '$2b$10$X61h8D5OnJoPn./CzmDVeeVtl7AB3QE7Pr9xmAvQYO7BrhJ/EpfB.', 'moderator');

INSERT INTO cards (title, is_done, owner_id) VALUES
  ('Проверить макет доски', true, (SELECT id FROM users WHERE email = 'anna@example.com')),
  ('Подключить сервер', false, (SELECT id FROM users WHERE email = 'anna@example.com')),
  ('Проверить форму', false, (SELECT id FROM users WHERE email = 'boris@example.com'));
