INSERT INTO users (email) VALUES ('anna@example.com');

INSERT INTO cards (title, is_done, owner_id) VALUES
  ('Проверить макет доски', true, (SELECT id FROM users WHERE email = 'anna@example.com')),
  ('Подключить сервер', false, (SELECT id FROM users WHERE email = 'anna@example.com')),
  ('Проверить форму', false, (SELECT id FROM users WHERE email = 'anna@example.com'));
