-- OUTER_WORLDS Supabase Database Schema
-- Run this in Supabase SQL Editor

-- Create planets table
CREATE TABLE IF NOT EXISTS planets (
  id TEXT PRIMARY KEY,
  uuid UUID DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  tagline TEXT,
  description TEXT,
  diameter INTEGER,
  atmosphere TEXT,
  avg_temperature TEXT,
  year_length TEXT,
  avg_distance_from_earth_km BIGINT,
  travel_time_days INTEGER,
  travel_time_display TEXT,
  fun_fact TEXT,
  featured_image TEXT,
  image_credit TEXT,
  "order" INTEGER,
  color TEXT,
  texture_map TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create galleries table
CREATE TABLE IF NOT EXISTS galleries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  planet TEXT,
  url TEXT NOT NULL,
  caption TEXT,
  credit TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create mars_mission table
CREATE TABLE IF NOT EXISTS mars_mission (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  launch_date TIMESTAMPTZ NOT NULL,
  mission_name TEXT,
  description TEXT,
  details JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE planets ENABLE ROW LEVEL SECURITY;
ALTER TABLE galleries ENABLE ROW LEVEL SECURITY;
ALTER TABLE mars_mission ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (to allow re-running this script)
DROP POLICY IF EXISTS "Enable read access for all users" ON planets;
DROP POLICY IF EXISTS "Enable read access for all users" ON galleries;
DROP POLICY IF EXISTS "Enable read access for all users" ON mars_mission;

-- Create policies for public read access
CREATE POLICY "Enable read access for all users" ON planets
  FOR SELECT USING (true);

CREATE POLICY "Enable read access for all users" ON galleries
  FOR SELECT USING (true);

CREATE POLICY "Enable read access for all users" ON mars_mission
  FOR SELECT USING (true);

-- Seed planet data
INSERT INTO planets (id, uuid, name, slug, tagline, description, diameter, atmosphere, avg_temperature, year_length, avg_distance_from_earth_km, travel_time_days, travel_time_display, fun_fact, featured_image, image_credit, "order", color, texture_map) VALUES
('mercury', 'dcf8d8e3-5321-4d32-9382-74d324204523', 'MERCURY', 'mercury', 'THE SWIFT PLANET', 'Mercury is the smallest planet in our solar system and closest to the Sun.', 4879, 'Thin (Oxygen, Sodium, Hydrogen)', '-180°C to 430°C', '88 Earth Days', 77000000, 40, '40 DAYS', 'Mercury is shrinking! It gets smaller as its iron core cools.', 'https://assets.science.nasa.gov/content/dam/science/psd/photojournal/pia/pia13/pia13840/PIA13840.jpg', 'NASA/JHUAPL/Carnegie', 1, '#A5A5A5', 'https://cdn.jsdelivr.net/gh/turban/webgl-earth@master/images/mercury-1024.jpg'),
('venus', '849c4501-c50d-4f79-8472-358055642a8b', 'VENUS', 'venus', 'EARTH''S EVIL TWIN', 'Venus spins slowly in the opposite direction from most planets.', 12104, 'Thick (Carbon Dioxide, Nitrogen)', '462°C', '225 Earth Days', 41000000, 109, '3.5 MONTHS', 'A day on Venus is longer than a year on Venus due to slow rotation.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Venus-real_color.jpg/600px-Venus-real_color.jpg', 'NASA/JPL', 2, '#E3BB76', 'https://cdn.jsdelivr.net/gh/turban/webgl-earth@master/images/venus-1024.jpg'),
('earth', 'e713583a-f10e-4340-911d-231145100912', 'EARTH', 'earth', 'THE PALE BLUE DOT', 'Earth is our home planet. It is the only place we know of so far that''s inhabited by living things.', 12742, 'Nitrogen, Oxygen', '15°C', '365.25 Days', 0, 0, 'ORIGIN', 'Earth is the only known planet to have active plate tectonics.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/600px-The_Earth_seen_from_Apollo_17.jpg', 'NASA/Apollo 17', 3, '#22A6B3', 'https://cdn.jsdelivr.net/gh/turban/webgl-earth@master/images/2_no_clouds_4k.jpg'),
('mars', 'c645e317-1065-4f32-8431-753174160431', 'MARS', 'mars', 'THE RED PLANET', 'Mars is a dusty, cold, desert world with a very thin atmosphere.', 6779, 'Thin (Carbon Dioxide)', '-63°C', '687 Earth Days', 78000000, 200, '7 MONTHS', 'Mars has the largest volcano in the solar system, Olympus Mons.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/OSIRIS_Mars_true_color.jpg/600px-OSIRIS_Mars_true_color.jpg', 'ESA/OSIRIS', 4, '#D14B2B', 'https://cdn.jsdelivr.net/gh/turban/webgl-earth@master/images/mars-1024.jpg'),
('jupiter', 'd7482312-3021-4321-8932-173821738123', 'JUPITER', 'jupiter', 'KING of PLANETS', 'Jupiter is more than twice as massive as all the other planets combined.', 139820, 'Hydrogen, Helium', '-108°C', '11.86 Earth Years', 628000000, 1800, '5 YEARS', 'Jupiter''s Great Red Spot is a storm bigger than Earth.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Jupiter.jpg/600px-Jupiter.jpg', 'NASA/Cassini', 5, '#C88B3A', 'https://cdn.jsdelivr.net/gh/turban/webgl-earth@master/images/jupiter-1024.jpg'),
('saturn', 'a8934123-4321-4091-8431-739182371239', 'SATURN', 'saturn', 'THE JEWEL OF THE SYSTEM', 'Adorned with a dazzling, complex system of icy rings.', 116460, 'Hydrogen, Helium', '-139°C', '29.45 Earth Years', 1275000000, 2500, '7 YEARS', 'Saturn could float in water because its density is lower than water.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Saturn_during_Equinox.jpg/1280px-Saturn_during_Equinox.jpg', 'NASA/Voyager 2', 6, '#E3CD94', 'https://cdn.jsdelivr.net/gh/turban/webgl-earth@master/images/saturn-1024.jpg'),
('uranus', 'b7834912-4321-4091-8431-739182371239', 'URANUS', 'uranus', 'SIDEWAYS ICE GIANT', 'Uranus is the seventh planet from the Sun.', 50724, 'Hydrogen, Helium, Methane', '-195°C', '84 Earth Years', 2720000000, 5500, '15 YEARS', 'Uranus rotates on its side, rolling around the sun like a ball.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Uranus2.jpg/600px-Uranus2.jpg', 'NASA/Voyager 2', 7, '#4FD0E7', 'https://cdn.jsdelivr.net/gh/turban/webgl-earth@master/images/uranus-1024.jpg'),
('neptune', 'f2349123-4321-4091-8431-739182371239', 'NEPTUNE', 'neptune', 'THE WINDY GIANT', 'Dark, cold and whipped by supersonic winds, ice giant Neptune.', 49244, 'Hydrogen, Helium, Methane', '-201°C', '164.8 Earth Years', 4350000000, 8500, '23 YEARS', 'Neptune has supersonic winds that can reach 1,300 mph.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Neptune_Full.jpg/600px-Neptune_Full.jpg', 'NASA/Voyager 2', 8, '#3E54E8', 'https://cdn.jsdelivr.net/gh/turban/webgl-earth@master/images/neptune-1024.jpg')
ON CONFLICT (id) DO UPDATE SET texture_map = EXCLUDED.texture_map;

-- Seed Mars mission data
INSERT INTO mars_mission (launch_date, mission_name, description) VALUES
('2026-09-01 00:00:00+00', 'Human Multi-Planetary Goal', 'The colonization of Mars to make humanity multi-planetary.')
ON CONFLICT DO NOTHING;

-- Seed gallery data with SpaceX Rocket Images
DELETE FROM galleries;
INSERT INTO galleries (planet, url, caption, credit) VALUES
('SpaceX', 'https://www.spacex.com/static/images/backgrounds/f9_feature.webp', 'Falcon 9 Launch', 'SpaceX'),
('SpaceX', 'https://www.spacex.com/static/images/backgrounds/fh_feature.webp', 'Falcon Heavy Liftoff', 'SpaceX'),
('SpaceX', 'https://www.spacex.com/static/images/backgrounds/dragon_feature.webp', 'Dragon Spacecraft', 'SpaceX'),
('SpaceX', 'https://www.spacex.com/static/images/backgrounds/starship_feature.webp', 'Starship Flight Test', 'SpaceX'),
('SpaceX', 'https://www.spacex.com/static/images/backgrounds/starlink_feature.webp', 'Starlink Deployment', 'SpaceX'),
('SpaceX', 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=80&w=1200', 'SpaceX Rocket on Pad', 'Unsplash/SpaceX'),
('SpaceX', 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&q=80&w=1200', 'Falcon 9 Night Launch', 'Unsplash/SpaceX'),
('SpaceX', 'https://images.unsplash.com/photo-1614728263952-84ea206f9c45?auto=format&fit=crop&q=80&w=1200', 'Dragon in Orbit', 'Unsplash/NASA'),
('SpaceX', 'https://www.spacex.com/static/images/backgrounds/eva_feature.webp', 'Extravehicular Activity', 'SpaceX'),
('SpaceX', 'https://www.spacex.com/static/images/backgrounds/hls_feature.webp', 'Human Landing System', 'SpaceX');
ON CONFLICT DO NOTHING;

