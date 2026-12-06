-- Add cover_url to spaces and attach real photos to seeded spaces & guides
ALTER TABLE spaces ADD COLUMN cover_url TEXT DEFAULT '';

UPDATE spaces SET cover_url = '/photos/olas-camp.webp' WHERE slug = 'olas-de-chile';
UPDATE spaces SET cover_url = '/photos/breaker-panel.jpg' WHERE slug = 'maison-des-tilleuls';
UPDATE spaces SET cover_url = '/photos/coffee-machine.jpg' WHERE slug = 'aji-hostal';

UPDATE guides SET image_url = '/photos/olas-solar.jpg' WHERE slug = 'olas-solar';
UPDATE guides SET image_url = '/photos/eco-shower.jpg',
  items_json = json_replace(items_json, '$[0].x', 78, '$[0].y', 38, '$[1].x', 20, '$[1].y', 60)
  WHERE slug = 'olas-duchas';

UPDATE guides SET image_url = '/photos/breaker-panel.jpg',
  items_json = json_replace(items_json, '$[0].x', 50, '$[0].y', 68, '$[1].x', 25, '$[1].y', 36, '$[2].x', 75, '$[2].y', 36)
  WHERE slug = 'maison-electricite';

UPDATE guides SET image_url = '/photos/coffee-machine.jpg',
  items_json = json_replace(items_json, '$[0].x', 41, '$[0].y', 29, '$[1].x', 24, '$[1].y', 50, '$[2].x', 74, '$[2].y', 66)
  WHERE slug = 'aji-cafe';
