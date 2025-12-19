-- Seed Airlines
INSERT INTO airlines (code, name, logo_url) VALUES
('UA', 'United Airlines', 'https://upload.wikimedia.org/wikipedia/en/e/e0/United_Airlines_logo.svg'),
('AA', 'American Airlines', 'https://upload.wikimedia.org/wikipedia/en/0/0e/American_Airlines_logo.svg'),
('DL', 'Delta Airlines', 'https://upload.wikimedia.org/wikipedia/en/3/37/Delta_Air_Lines_logo.svg'),
('SW', 'Southwest Airlines', 'https://upload.wikimedia.org/wikipedia/en/5/51/Southwest_Airlines_logo.svg'),
('BA', 'British Airways', 'https://upload.wikimedia.org/wikipedia/en/b/ba/British_Airways.svg'),
('LH', 'Lufthansa', 'https://upload.wikimedia.org/wikipedia/en/d/df/Lufthansa.svg'),
('AF', 'Air France', 'https://upload.wikimedia.org/wikipedia/en/0/0f/Air_France_logo.svg'),
('KL', 'KLM', 'https://upload.wikimedia.org/wikipedia/en/5/50/KLM_logo.svg'),
('SQ', 'Singapore Airlines', 'https://upload.wikimedia.org/wikipedia/en/e/ec/Singapore_Airlines_Logo.svg'),
('AE', 'Aegean Airlines', 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Aegean_Air_Logo.svg');

-- Seed Airports (20+ major airports)
INSERT INTO airports (iata_code, name, city, country, timezone) VALUES
('JFK', 'John F. Kennedy International', 'New York', 'United States', 'America/New_York'),
('LAX', 'Los Angeles International', 'Los Angeles', 'United States', 'America/Los_Angeles'),
('ORD', 'Chicago O''Hare International', 'Chicago', 'United States', 'America/Chicago'),
('DFW', 'Dallas/Fort Worth International', 'Dallas', 'United States', 'America/Chicago'),
('DEN', 'Denver International', 'Denver', 'United States', 'America/Denver'),
('SFO', 'San Francisco International', 'San Francisco', 'United States', 'America/Los_Angeles'),
('MIA', 'Miami International', 'Miami', 'United States', 'America/New_York'),
('BOS', 'Boston Logan International', 'Boston', 'United States', 'America/New_York'),
('ATL', 'Hartsfield-Jackson Atlanta', 'Atlanta', 'United States', 'America/New_York'),
('SEA', 'Seattle-Tacoma International', 'Seattle', 'United States', 'America/Los_Angeles'),
('LHR', 'London Heathrow', 'London', 'United Kingdom', 'Europe/London'),
('CDG', 'Paris Charles de Gaulle', 'Paris', 'France', 'Europe/Paris'),
('FRA', 'Frankfurt am Main', 'Frankfurt', 'Germany', 'Europe/Berlin'),
('AMS', 'Amsterdam Airport Schiphol', 'Amsterdam', 'Netherlands', 'Europe/Amsterdam'),
('DUB', 'Dublin Airport', 'Dublin', 'Ireland', 'Europe/Dublin'),
('BCN', 'Barcelona El Prat', 'Barcelona', 'Spain', 'Europe/Madrid'),
('FCO', 'Rome Fiumicino', 'Rome', 'Italy', 'Europe/Rome'),
('MUC', 'Munich Franz Josef Strauss', 'Munich', 'Germany', 'Europe/Berlin'),
('NRT', 'Narita International', 'Tokyo', 'Japan', 'Asia/Tokyo'),
('HND', 'Tokyo Haneda', 'Tokyo', 'Japan', 'Asia/Tokyo'),
('SIN', 'Singapore Changi', 'Singapore', 'Singapore', 'Asia/Singapore'),
('HKG', 'Hong Kong International', 'Hong Kong', 'Hong Kong', 'Asia/Hong_Kong'),
('SYD', 'Sydney Kingsford Smith', 'Sydney', 'Australia', 'Australia/Sydney'),
('MEL', 'Melbourne Tullamarine', 'Melbourne', 'Australia', 'Australia/Melbourne');

-- Seed Flights (50+ flights with varied routes and times)
INSERT INTO flights (airline_id, departure_airport_id, arrival_airport_id, departure_time, arrival_time, flight_number, aircraft_type, total_seats, available_seats, base_price)
SELECT 
  a.id,
  d.id,
  arr.id,
  NOW() + INTERVAL '1 day' + (INTERVAL '1 hour' * floor(random() * 24))::interval,
  NOW() + INTERVAL '1 day' + (INTERVAL '1 hour' * (floor(random() * 24) + 6))::interval,
  CONCAT(a.code, '-', LPAD(floor(random() * 10000)::text, 4, '0')),
  'Boeing 787',
  300,
  300,
  ROUND((100 + random() * 600)::numeric, 2)
FROM 
  airlines a,
  airports d,
  airports arr
WHERE 
  d.id != arr.id
  AND random() < 0.15
LIMIT 50;

-- Ensure we have at least 50 flights
INSERT INTO flights (airline_id, departure_airport_id, arrival_airport_id, departure_time, arrival_time, flight_number, aircraft_type, total_seats, available_seats, base_price)
SELECT 
  (ARRAY(SELECT id FROM airlines ORDER BY random()))[1],
  (ARRAY(SELECT id FROM airports ORDER BY random()))[1],
  (ARRAY(SELECT id FROM airports WHERE id != (ARRAY(SELECT id FROM airports ORDER BY random()))[1] ORDER BY random()))[1],
  NOW() + INTERVAL '2 days' + (INTERVAL '1 hour' * floor(random() * 48))::interval,
  NOW() + INTERVAL '2 days' + (INTERVAL '1 hour' * (floor(random() * 48) + 8))::interval,
  CONCAT('FV', '-', LPAD(floor(random() * 10000)::text, 4, '0')),
  'Airbus A380',
  350,
  350,
  ROUND((150 + random() * 500)::numeric, 2)
FROM generate_series(1, 30)
WHERE (SELECT COUNT(*) FROM flights) < 50;
