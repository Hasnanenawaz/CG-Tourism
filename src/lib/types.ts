export interface Destination {
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  description: string;
  history: string | null;
  overview: string | null;
  district: string;
  state: string;
  latitude: number | null;
  longitude: number | null;
  best_time_to_visit: string | null;
  weather_info: WeatherInfo | null;
  how_to_reach: HowToReach | null;
  nearest_airport: string | null;
  nearest_railway: string | null;
  distance_from_raipur: string | null;
  top_attractions: Attraction[] | null;
  things_to_do: ThingToDo[] | null;
  restaurants: Restaurant[] | null;
  travel_tips: string[] | null;
  photography_spots: PhotographySpot[] | null;
  faqs: FAQ[] | null;
  hero_image: string | null;
  gallery: string[] | null;
  video_url: string | null;
  meta_title: string | null;
  meta_description: string | null;
  keywords: string[] | null;
  og_image: string | null;
  is_featured: boolean;
  is_trending: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface WeatherInfo {
  summer: string;
  winter: string;
  monsoon: string;
  current_temp?: string;
}

export interface HowToReach {
  by_air: string;
  by_rail: string;
  by_road: string;
}

export interface Attraction {
  name: string;
  description: string;
  image?: string;
}

export interface ThingToDo {
  activity: string;
  description: string;
}

export interface Restaurant {
  name: string;
  cuisine: string;
  price_range: string;
}

export interface PhotographySpot {
  name: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Package {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description: string | null;
  category: string;
  duration_days: number;
  duration_nights: number | null;
  price: number;
  original_price: number | null;
  currency: string;
  price_per_person: boolean;
  itinerary: ItineraryDay[] | null;
  inclusions: string[] | null;
  exclusions: string[] | null;
  highlights: string[] | null;
  destination_ids: string[] | null;
  hero_image: string | null;
  gallery: string[] | null;
  rating: number;
  review_count: number;
  meta_title: string | null;
  meta_description: string | null;
  is_featured: boolean;
  is_published: boolean;
  max_group_size: number | null;
  created_at: string;
  updated_at: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals: string;
  activities: string[];
}

export interface Hotel {
  id: string;
  name: string;
  slug: string;
  description: string;
  destination_id: string | null;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  star_rating: number | null;
  price_range: string | null;
  starting_price: number | null;
  amenities: string[] | null;
  room_types: RoomType[] | null;
  check_in: string | null;
  check_out: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  booking_url: string | null;
  hero_image: string | null;
  gallery: string[] | null;
  rating: number;
  review_count: number;
  meta_title: string | null;
  meta_description: string | null;
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface RoomType {
  type: string;
  price: number;
  description: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category_id: string | null;
  category?: BlogCategory;
  tags: string[] | null;
  author_name: string;
  author_image: string | null;
  author_bio: string | null;
  hero_image: string | null;
  gallery: string[] | null;
  meta_title: string | null;
  meta_description: string | null;
  focus_keyword: string | null;
  keywords: string[] | null;
  faqs: FAQ[] | null;
  related_destination_ids: string[] | null;
  related_package_ids: string[] | null;
  reading_time: number | null;
  view_count: number;
  is_featured: boolean;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Event {
  id: string;
  name: string;
  slug: string;
  description: string;
  destination_id: string | null;
  venue: string | null;
  start_date: string | null;
  end_date: string | null;
  month: string | null;
  is_recurring: boolean;
  category: string | null;
  highlights: string[] | null;
  hero_image: string | null;
  gallery: string[] | null;
  meta_title: string | null;
  meta_description: string | null;
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  user_id: string | null;
  user_name: string;
  user_image: string | null;
  reviewable_type: string;
  reviewable_id: string;
  rating: number;
  title: string | null;
  content: string | null;
  images: string[] | null;
  travel_date: string | null;
  is_verified: boolean;
  is_approved: boolean;
  created_at: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  name: string | null;
  is_active: boolean;
  subscribed_at: string;
}

export interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
  meta_title: string | null;
  meta_description: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface SearchResult {
  type: "destination" | "package" | "hotel" | "blog";
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string | null;
}

export interface District {
  name: string;
  code: string;
  latitude: number;
  longitude: number;
  destinations?: string[];
}
