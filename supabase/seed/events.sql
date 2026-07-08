-- Blog categories first
INSERT INTO blog_categories (name, slug, description) VALUES
('Travel Guides', 'travel-guides', 'Comprehensive guides for planning your Chhattisgarh trip'),
('Destinations', 'destinations', 'In-depth destination features and highlights'),
('Wildlife', 'wildlife', 'Wildlife, nature, and safari experiences'),
('Culture', 'culture', 'Tribal culture, festivals, and traditions'),
('Food & Travel', 'food-travel', 'Local cuisine and culinary experiences');

-- Events / Festivals
INSERT INTO events (name, slug, description, venue, start_date, end_date, month, is_recurring, category, highlights, is_featured, is_published)
VALUES

('Bastar Dussehra', 'bastar-dussehra',
  'Bastar Dussehra is the world''s longest Dussehra festival, spanning 75 days from Hareli to Ashwin Maas. Unlike traditional Ram-Ravana Dussehra, the Bastar Dussehra worships Goddess Danteshwari - the presiding deity of Bastar. It is a spectacular tribal religious festival involving thousands of devotees, elaborate rituals, and unique ceremonies unseen elsewhere in India.',
  'Jagdalpur, Bastar', '2025-10-02', '2025-12-15', 'October-December',
  true, 'festival',
  ARRAY['75-day duration makes it the longest Dussehra in the world', 'Worship of Goddess Danteshwari rather than Lord Rama', 'Spectacular Rath Yatra with a massive wooden chariot', 'Thousands of tribal devotees participate', 'Unique rituals specific to Bastar tribal tradition'],
  true, true),

('Madai Festival', 'madai-festival',
  'Madai is a traditional tribal fair celebrated throughout Chhattisgarh, particularly in Bastar. Each village celebrates its own Madai at different times, featuring tribal dancing, music, trading of goods, and worship of local deities. The Dantewada Madai is one of the most spectacular.',
  'Various locations, Bastar district', '2025-01-15', '2025-03-30', 'January-March',
  true, 'festival',
  ARRAY['Traditional tribal music with distinctive instruments', 'Gond and Maria tribal dances', 'Trading of livestock and crafts', 'Worship of village deities', 'Colorful tribal attire'],
  true, true),

('Chakradhar Samaroh', 'chakradhar-samaroh',
  'The Chakradhar Samaroh is a prestigious classical music and dance festival held in Raipur, named after the ruler of the Raigarh princely state who was a legendary patron of classical arts. The festival brings together some of India''s finest classical dancers and musicians for performances over several days.',
  'Raipur', '2025-12-01', '2025-12-05', 'December',
  true, 'cultural',
  ARRAY['Top classical dancers and musicians from across India', 'Kathak, Bharatnatyam, Odissi, and other dance forms', 'Classical music recitals', 'Held in memory of music patron Maharaja Chakradhar Singh', 'Free entry for most performances'],
  false, true),

('Rajim Kumbh Mela', 'rajim-kumbh-mela',
  'Rajim Kumbh Mela is held at the sacred Rajim Triveni Sangam, the confluence of three rivers: Mahanadi, Pairi, and Sondur. The festival draws millions of pilgrims who come to bathe at the sacred confluence and visit the ancient Rajiv Lochan Temple. Sadhus, saints, and spiritual leaders gather here making it one of Chhattisgarh''s most important religious events.',
  'Rajim, Gariaband', '2026-02-15', '2026-03-01', 'February',
  true, 'festival',
  ARRAY['Sacred river bath at Triveni Sangam', 'Millions of pilgrims from across India', 'Ancient Rajiv Lochan Temple rituals', 'Gathering of saints and sadhus', 'Traditional religious processions'],
  true, true),

('Bastar Lokotsav', 'bastar-lokotsav',
  'Bastar Lokotsav is a state-organized cultural festival celebrating the folk arts, tribal crafts, and cultural heritage of the Bastar region. The festival features tribal dance performances, craft exhibitions, local cuisine, and demonstrations of traditional tribal skills in an accessible format for tourism.',
  'Jagdalpur, Bastar', '2026-01-26', '2026-01-30', 'January',
  true, 'cultural',
  ARRAY['Tribal dance performances from multiple Bastar tribes', 'Bastar craft exhibition and sale', 'Traditional Bastar cuisine stalls', 'Tribal music performances', 'Organized for cultural tourism and promotion'],
  false, true),

('National Tribal Dance Festival', 'national-tribal-dance-festival',
  'The National Tribal Dance Festival held in Raipur is a flagship event that brings tribal dance troupes from all major tribal states of India to Chhattisgarh''s capital. The 3-day festival features extraordinary performances by tribal communities from Chhattisgarh, Odisha, Jharkhand, Madhya Pradesh, Rajasthan, and northeast India.',
  'Science College Ground, Raipur', '2025-10-28', '2025-10-30', 'October',
  true, 'cultural',
  ARRAY['Tribal dance troupes from 20+ states', 'Rare tribal art forms preserved and performed', 'Over 100 dance groups participating', 'Free entry and open to public', 'Spectacular evening performances under lights'],
  true, true);
