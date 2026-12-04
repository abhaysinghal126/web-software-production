-- Deskspace seed data. Run after schema.sql.

-- admin login (used by the office manager)
INSERT INTO admin_users (username, password) VALUES ('admin', 'admin123');

-- bookable resources: desks + meeting rooms
INSERT INTO resources (name, kind, capacity, location) VALUES
  ('Desk 1',           'desk', 1,  'Main floor'),
  ('Desk 2',           'desk', 1,  'Main floor'),
  ('Desk 3',           'desk', 1,  'Main floor'),
  ('Desk 4',           'desk', 1,  'Main floor'),
  ('Desk 5',           'desk', 1,  'Window row'),
  ('Desk 6',           'desk', 1,  'Window row'),
  ('Standing Desk A',  'desk', 1,  'Quiet zone'),
  ('Standing Desk B',  'desk', 1,  'Quiet zone'),
  ('Meeting Room Oak',   'room', 6,  'First floor'),
  ('Meeting Room Birch', 'room', 4,  'First floor'),
  ('Boardroom Pine',     'room', 12, 'Second floor');

-- members
INSERT INTO members (name, email) VALUES
  ('Alice Kaarina',  'alice@example.com'),
  ('Bruno Salo',     'bruno@example.com'),
  ('Chen Wei',       'chen@example.com'),
  ('Dana Virtanen',  'dana@example.com'),
  ('Eero Niemi',     'eero@example.com'),
  ('Farah Haidari',  'farah@example.com'),
  ('Greta Lindholm', 'greta@example.com'),
  ('Hassan Ali',     'hassan@example.com'),
  ('Iiris Koski',    'iiris@example.com'),
  ('Jonas Berg',     'jonas@example.com'),
  ('Kaisa Rinne',    'kaisa@example.com'),
  ('Liam Murphy',    'liam@example.com');

-- a handful of bookings around today so the day view has something to show
INSERT INTO bookings (resource_id, member_id, starts_at, ends_at) VALUES
  (1,  1, CURRENT_DATE + time '09:00', CURRENT_DATE + time '12:00'),
  (2,  2, CURRENT_DATE + time '09:00', CURRENT_DATE + time '17:00'),
  (3,  3, CURRENT_DATE + time '13:00', CURRENT_DATE + time '17:00'),
  (5,  4, CURRENT_DATE + time '10:00', CURRENT_DATE + time '11:00'),
  (9,  5, CURRENT_DATE + time '10:00', CURRENT_DATE + time '11:30'),
  (9,  6, CURRENT_DATE + time '14:00', CURRENT_DATE + time '15:00'),
  (10, 7, CURRENT_DATE + time '09:30', CURRENT_DATE + time '10:30'),
  (11, 8, CURRENT_DATE + time '15:00', CURRENT_DATE + time '17:00'),
  (1,  9, (CURRENT_DATE + 1) + time '09:00', (CURRENT_DATE + 1) + time '11:00'),
  (4, 10, (CURRENT_DATE + 1) + time '13:00', (CURRENT_DATE + 1) + time '16:00'),
  (9, 11, (CURRENT_DATE + 1) + time '11:00', (CURRENT_DATE + 1) + time '12:00'),
  (2,  3, (CURRENT_DATE + 2) + time '09:00', (CURRENT_DATE + 2) + time '12:00'),
  (6,  7, (CURRENT_DATE + 2) + time '10:00', (CURRENT_DATE + 2) + time '17:00'),
  (10, 1, (CURRENT_DATE + 2) + time '14:00', (CURRENT_DATE + 2) + time '15:30');
