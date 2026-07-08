CREATE TABLE packages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  short_description TEXT,
  category TEXT NOT NULL,
  duration_days INTEGER NOT NULL,
  duration_nights INTEGER,
  price DECIMAL(10, 2) NOT NULL,
  original_price DECIMAL(10, 2),
  currency TEXT DEFAULT 'INR',
  price_per_person BOOLEAN DEFAULT true,
  itinerary JSONB,
  inclusions TEXT[],
  exclusions TEXT[],
  highlights TEXT[],
  destination_ids UUID[],
  hero_image TEXT,
  gallery TEXT[],
  rating DECIMAL(2, 1) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  meta_title TEXT,
  meta_description TEXT,
  is_featured BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT true,
  max_group_size INTEGER,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_packages_slug ON packages(slug);
CREATE INDEX idx_packages_category ON packages(category);
