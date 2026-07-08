import type { Destination, Package, Event, Blog } from "@/lib/types";

/**
 * Fallback content shown when Supabase has no real rows yet (placeholder
 * credentials / empty tables). Each homepage section swaps to this the
 * moment real data exists — see the `.length ? data : DEMO_*` checks in
 * the corresponding components.
 */

const now = new Date().toISOString();

function destination(partial: Partial<Destination> & Pick<Destination, "id" | "name" | "slug" | "district" | "hero_image">): Destination {
  return {
    tagline: null,
    description: "",
    history: null,
    overview: null,
    state: "Chhattisgarh",
    latitude: null,
    longitude: null,
    best_time_to_visit: null,
    weather_info: null,
    how_to_reach: null,
    nearest_airport: null,
    nearest_railway: null,
    distance_from_raipur: null,
    top_attractions: null,
    things_to_do: null,
    restaurants: null,
    travel_tips: null,
    photography_spots: null,
    faqs: null,
    gallery: null,
    video_url: null,
    meta_title: null,
    meta_description: null,
    keywords: null,
    og_image: null,
    is_featured: true,
    is_trending: true,
    is_published: true,
    sort_order: 0,
    created_at: now,
    updated_at: now,
    ...partial,
  };
}

export const DEMO_DESTINATIONS: Destination[] = [
  destination({
    id: "demo-chitrakote-falls",
    name: "Chitrakote Falls",
    slug: "chitrakote-falls",
    district: "Bastar",
    tagline: "The Niagara of India, in horseshoe monsoon flood",
    hero_image: "https://images.unsplash.com/photo-1602298674761-700e96568f5f?w=1200&q=80",
  }),
  destination({
    id: "demo-mainpat",
    name: "Mainpat",
    slug: "mainpat",
    district: "Surguja",
    tagline: "Misty highlands and a Tibetan monastery town",
    hero_image: "https://images.unsplash.com/photo-1556648011-e01aca870a81?w=1200&q=80",
  }),
  destination({
    id: "demo-kanger-valley",
    name: "Kanger Valley",
    slug: "kanger-valley",
    district: "Bastar",
    tagline: "Limestone caves and untouched sal forest",
    hero_image: "https://images.unsplash.com/photo-1511936606692-5e0d73f6b638?w=1200&q=80",
  }),
  destination({
    id: "demo-sirpur",
    name: "Sirpur",
    slug: "sirpur",
    district: "Mahasamund",
    tagline: "Ancient brick temples on the Mahanadi",
    hero_image: "https://images.unsplash.com/photo-1616377009507-c8111f07aced?w=1200&q=80",
  }),
  destination({
    id: "demo-barnawapara",
    name: "Barnawapara Wildlife Sanctuary",
    slug: "barnawapara-wildlife-sanctuary",
    district: "Gariaband",
    tagline: "Leopard and sloth bear country, deep in sal forest",
    hero_image: "https://images.unsplash.com/photo-1615963244664-5b845b2025ee?w=1200&q=80",
  }),
  destination({
    id: "demo-jagdalpur",
    name: "Jagdalpur",
    slug: "jagdalpur",
    district: "Bastar",
    tagline: "Gateway to Bastar's tribal heartland",
    hero_image: "https://images.unsplash.com/photo-1519830103773-4bdc5166a0db?w=1200&q=80",
  }),
];

function pkg(partial: Partial<Package> & Pick<Package, "id" | "name" | "slug" | "category" | "hero_image" | "price">): Package {
  return {
    description: "",
    short_description: null,
    duration_days: 4,
    duration_nights: 3,
    original_price: null,
    currency: "INR",
    price_per_person: true,
    itinerary: null,
    inclusions: null,
    exclusions: null,
    highlights: null,
    destination_ids: null,
    gallery: null,
    rating: 4.7,
    review_count: 32,
    meta_title: null,
    meta_description: null,
    is_featured: true,
    is_published: true,
    max_group_size: 8,
    created_at: now,
    updated_at: now,
    ...partial,
  };
}

export const DEMO_PACKAGES: Package[] = [
  pkg({
    id: "demo-bastar-tribal-explorer",
    name: "Bastar Tribal Explorer",
    slug: "bastar-tribal-explorer",
    category: "adventure",
    price: 14999,
    original_price: 18999,
    duration_days: 4,
    duration_nights: 3,
    hero_image: "https://images.unsplash.com/photo-1633716898262-0e1469d55bb3?w=1200&q=80",
    highlights: ["Chitrakote Falls at sunset", "Tribal weekly haat market", "Kanger Valley caves"],
  }),
  pkg({
    id: "demo-mainpat-weekend",
    name: "Mainpat Weekend Getaway",
    slug: "mainpat-weekend-getaway",
    category: "weekend",
    price: 7999,
    duration_days: 2,
    duration_nights: 1,
    hero_image: "https://images.unsplash.com/photo-1628841380003-90e0e39b3ba1?w=1200&q=80",
    highlights: ["Tibetan monastery visit", "Sunset point trek", "Bonfire evening"],
  }),
  pkg({
    id: "demo-wildlife-safari",
    name: "Wildlife Safari Package",
    slug: "wildlife-safari-package",
    category: "wildlife",
    price: 16999,
    duration_days: 5,
    duration_nights: 4,
    hero_image: "https://images.unsplash.com/photo-1508817628294-5a453fa0b8fb?w=1200&q=80",
    highlights: ["Achanakmar tiger reserve", "Barnawapara jeep safari", "Naturalist-led walks"],
  }),
  pkg({
    id: "demo-pilgrimage-circuit",
    name: "Pilgrimage Circuit",
    slug: "pilgrimage-circuit",
    category: "pilgrimage",
    price: 11999,
    duration_days: 4,
    duration_nights: 3,
    hero_image: "https://images.unsplash.com/photo-1529733772151-bab41484710a?w=1200&q=80",
    highlights: ["Dongargarh temple", "Sirpur ruins", "Rajim Triveni Sangam"],
  }),
  pkg({
    id: "demo-family-explorer",
    name: "Family Explorer",
    slug: "family-explorer",
    category: "family",
    price: 12999,
    duration_days: 5,
    duration_nights: 4,
    hero_image: "https://images.unsplash.com/photo-1591849995584-262878b2d556?w=1200&q=80",
    highlights: ["Gangrel Dam boating", "Jungle safari for kids", "Local craft workshops"],
  }),
  pkg({
    id: "demo-sal-forest-retreat",
    name: "Sal Forest Retreat",
    slug: "sal-forest-retreat",
    category: "honeymoon",
    price: 19999,
    original_price: 23999,
    duration_days: 3,
    duration_nights: 2,
    hero_image: "https://images.unsplash.com/photo-1445287295867-134337e27c2a?w=1200&q=80",
    highlights: ["Private forest cottage", "Candlelight dinner", "Guided nature walk"],
  }),
];

function event(partial: Partial<Event> & Pick<Event, "id" | "name" | "slug" | "hero_image">): Event {
  return {
    description: "",
    destination_id: null,
    venue: null,
    start_date: null,
    end_date: null,
    month: null,
    is_recurring: true,
    category: "festival",
    highlights: null,
    gallery: null,
    meta_title: null,
    meta_description: null,
    is_featured: true,
    is_published: true,
    created_at: now,
    updated_at: now,
    ...partial,
  };
}

export const DEMO_EVENTS: Event[] = [
  event({
    id: "demo-bastar-dussehra",
    name: "Bastar Dussehra",
    slug: "bastar-dussehra",
    description: "A 75-day tribal festival unlike anywhere else in India, centered on Jagdalpur's Danteshwari temple.",
    venue: "Jagdalpur",
    month: "October",
    hero_image: "https://images.unsplash.com/photo-1603228254119-e6a4d095dc59?w=1200&q=80",
  }),
  event({
    id: "demo-rajim-kumbh",
    name: "Rajim Kumbh Mela",
    slug: "rajim-kumbh-mela",
    description: "Chhattisgarh's own mini Kumbh, held at the sacred Triveni Sangam in Rajim.",
    venue: "Rajim",
    month: "February",
    hero_image: "https://images.unsplash.com/photo-1617173315663-a6f63e72634e?w=1200&q=80",
  }),
  event({
    id: "demo-madai-festival",
    name: "Madai Festival",
    slug: "madai-festival",
    description: "Post-harvest tribal gathering across Bastar with dance, music, and forest produce markets.",
    venue: "Bastar region",
    month: "December",
    hero_image: "https://images.unsplash.com/photo-1553334490-011441d86dbb?w=1200&q=80",
  }),
];

function blog(partial: Partial<Blog> & Pick<Blog, "id" | "title" | "slug" | "hero_image">): Blog {
  return {
    excerpt: "",
    content: "",
    category_id: null,
    tags: null,
    author_name: "CG Travel Editorial",
    author_image: null,
    author_bio: null,
    gallery: null,
    meta_title: null,
    meta_description: null,
    focus_keyword: null,
    keywords: null,
    faqs: null,
    related_destination_ids: null,
    related_package_ids: null,
    reading_time: 6,
    view_count: 0,
    is_featured: true,
    is_published: true,
    published_at: now,
    created_at: now,
    updated_at: now,
    ...partial,
  };
}

export const DEMO_BLOGS: Blog[] = [
  blog({
    id: "demo-blog-chitrakote",
    title: "Chasing the Monsoon at Chitrakote Falls",
    slug: "chasing-the-monsoon-at-chitrakote-falls",
    excerpt: "Why late September is the one window every photographer should plan around — and how to get the shot without the crowds.",
    hero_image: "https://images.unsplash.com/photo-1611223157162-e4cb1419a7d6?w=1200&q=80",
  }),
  blog({
    id: "demo-blog-mainpat",
    title: "A Weekend in Mainpat, Chhattisgarh's Tibet",
    slug: "a-weekend-in-mainpat",
    excerpt: "Monasteries, misty pine forests, and a climate that feels borrowed from the Himalayas.",
    hero_image: "https://images.unsplash.com/photo-1633975529666-aaa15ceeb2a9?w=1200&q=80",
  }),
  blog({
    id: "demo-blog-bastar-food",
    title: "Eating Your Way Through Bastar",
    slug: "eating-your-way-through-bastar",
    excerpt: "From red ant chutney to mahua-infused sweets — a first-timer's guide to tribal Chhattisgarh cuisine.",
    hero_image: "https://images.unsplash.com/photo-1763951719372-966cd0b75672?w=1200&q=80",
  }),
];
