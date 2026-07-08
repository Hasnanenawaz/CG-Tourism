CREATE TABLE destinations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  tagline TEXT,
  description TEXT NOT NULL,
  history TEXT,
  overview TEXT,
  district TEXT NOT NULL,
  state TEXT DEFAULT 'Chhattisgarh',
  latitude DECIMAL(10, 7),
  longitude DECIMAL(10, 7),
  best_time_to_visit TEXT,
  weather_info JSONB,
  how_to_reach JSONB,
  nearest_airport TEXT,
  nearest_railway TEXT,
  distance_from_raipur TEXT,
  top_attractions JSONB,
  things_to_do JSONB,
  restaurants JSONB,
  travel_tips TEXT[],
  photography_spots JSONB,
  faqs JSONB,
  hero_image TEXT,
  gallery TEXT[],
  video_url TEXT,
  meta_title TEXT,
  meta_description TEXT,
  keywords TEXT[],
  og_image TEXT,
  is_featured BOOLEAN DEFAULT false,
  is_trending BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_destinations_slug ON destinations(slug);
CREATE INDEX idx_destinations_district ON destinations(district);
CREATE INDEX idx_destinations_featured ON destinations(is_featured);
CREATE INDEX idx_destinations_trending ON destinations(is_trending);
