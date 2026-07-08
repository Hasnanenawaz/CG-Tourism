-- Enable RLS on all tables
ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE hotels ENABLE ROW LEVEL SECURITY;
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;

-- Public read access for published content
CREATE POLICY "Public can read published destinations"
  ON destinations FOR SELECT USING (is_published = true);

CREATE POLICY "Public can read published packages"
  ON packages FOR SELECT USING (is_published = true);

CREATE POLICY "Public can read published hotels"
  ON hotels FOR SELECT USING (is_published = true);

CREATE POLICY "Public can read published blogs"
  ON blogs FOR SELECT USING (is_published = true);

CREATE POLICY "Public can read published events"
  ON events FOR SELECT USING (is_published = true);

CREATE POLICY "Public can read approved reviews"
  ON reviews FOR SELECT USING (is_approved = true);

CREATE POLICY "Public can read published pages"
  ON pages FOR SELECT USING (is_published = true);

-- Anyone can subscribe to newsletter
CREATE POLICY "Anyone can subscribe"
  ON newsletter_subscribers FOR INSERT WITH CHECK (true);

-- Blog categories are public
CREATE POLICY "Public can read blog categories"
  ON blog_categories FOR SELECT USING (true);

-- Service role has full access (admin operations use SUPABASE_SERVICE_ROLE_KEY)
-- No additional policies needed - service role bypasses RLS
