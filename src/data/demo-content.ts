import type { Destination, Package, Event, Blog, Hotel } from "@/lib/types";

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
    description: "A 300-metre horseshoe curtain of water on the Indravati river, at its loudest and widest in the weeks just after monsoon peaks. Boatmen ferry visitors across the pool below the falls, and the surrounding forest holds a scatter of smaller cascades worth the extra walk.",
    best_time_to_visit: "Late September to November, right after the monsoon",
    distance_from_raipur: "290 km (approx. 6 hrs by road)",
    nearest_airport: "Jagdalpur Airport (38 km)",
    nearest_railway: "Jagdalpur Railway Station (38 km)",
  }),
  destination({
    id: "demo-mainpat",
    name: "Mainpat",
    slug: "mainpat",
    district: "Surguja",
    tagline: "Misty highlands and a Tibetan monastery town",
    hero_image: "https://images.unsplash.com/photo-1556648011-e01aca870a81?w=1200&q=80",
    description: "A pine-forested plateau at roughly 1,100 metres, home to one of India's oldest Tibetan refugee settlements since 1962. Cooler than anywhere else in the state, with a small monastery, a wool-and-momo market, and cliff-edge lookouts at Tiger Point and Sunset Point.",
    best_time_to_visit: "October to March",
    distance_from_raipur: "365 km (approx. 7.5 hrs by road)",
    nearest_airport: "Ambikapur Airport (55 km)",
  }),
  destination({
    id: "demo-kanger-valley",
    name: "Kanger Valley",
    slug: "kanger-valley",
    district: "Bastar",
    tagline: "Limestone caves and untouched sal forest",
    hero_image: "https://images.unsplash.com/photo-1511936606692-5e0d73f6b638?w=1200&q=80",
    description: "A national park built around dense, largely untouched sal forest and three major limestone cave systems — Kutumsar, Kailash, and Dandak. Kutumsar's cave is lit and open for guided visits; the park is also one of the last habitats of the rare wild buffalo.",
    best_time_to_visit: "November to March (caves close during monsoon)",
    distance_from_raipur: "300 km (approx. 6.5 hrs by road)",
    nearest_airport: "Jagdalpur Airport (27 km)",
  }),
  destination({
    id: "demo-sirpur",
    name: "Sirpur",
    slug: "sirpur",
    district: "Mahasamund",
    tagline: "Ancient brick temples on the Mahanadi",
    hero_image: "https://images.unsplash.com/photo-1616377009507-c8111f07aced?w=1200&q=80",
    description: "Once a major Buddhist and trade centre on the Mahanadi, now an open-air archaeological site. The 7th-century Lakshman Temple — among the finest brick temples surviving in India — anchors a wider complex of monasteries, viharas, and excavated ruins still being uncovered.",
    best_time_to_visit: "October to February",
    distance_from_raipur: "84 km (approx. 1.5 hrs by road)",
    nearest_railway: "Mahasamund Railway Station (35 km)",
  }),
  destination({
    id: "demo-barnawapara",
    name: "Barnawapara Wildlife Sanctuary",
    slug: "barnawapara-wildlife-sanctuary",
    district: "Gariaband",
    tagline: "Leopard and sloth bear country, deep in sal forest",
    hero_image: "https://images.unsplash.com/photo-1615963244664-5b845b2025ee?w=1200&q=80",
    description: "A compact, easy-to-reach sanctuary of sal and mixed deciduous forest, home to leopard, sloth bear, spotted deer, and over 150 recorded bird species. Jeep safaris run at dawn and dusk from the forest rest house, with far fewer crowds than better-known reserves.",
    best_time_to_visit: "November to April",
    distance_from_raipur: "115 km (approx. 2.5 hrs by road)",
  }),
  destination({
    id: "demo-jagdalpur",
    name: "Jagdalpur",
    slug: "jagdalpur",
    district: "Bastar",
    tagline: "Gateway to Bastar's tribal heartland",
    hero_image: "https://images.unsplash.com/photo-1519830103773-4bdc5166a0db?w=1200&q=80",
    description: "The natural base for exploring Bastar — Chitrakote and Kanger Valley are both within a short drive, and the town itself runs a large weekly tribal haat market alongside the 75-day Bastar Dussehra celebration each autumn. Also home to the Anthropological Museum's collection of Bastar tribal art and Dhokra metalwork.",
    best_time_to_visit: "October to March",
    distance_from_raipur: "300 km (approx. 6.5 hrs by road)",
    nearest_airport: "Jagdalpur Airport (in town)",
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
    inclusions: ["Accommodation on twin-sharing basis", "Daily breakfast and dinner", "AC vehicle for all transfers and sightseeing", "English/Hindi-speaking local guide", "All permits and entry fees"],
    exclusions: ["Airfare / train fare to Chhattisgarh", "Lunch and personal expenses", "Camera fees at monument sites", "Travel insurance"],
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
    description: "Four days through the heart of Bastar — Chitrakote Falls at their most dramatic, a genuine weekly tribal haat market, and a guided descent into the Kanger Valley cave systems. Small-group, guide-led, built around what Bastar actually looks like on an ordinary week rather than a festival calendar.",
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
    description: "A short escape to the cool pine plateau of Mainpat — the Tibetan settlement's monastery and market, a sunset trek to Tiger Point, and a bonfire evening under a noticeably clearer sky than most of the state. Built for a weekend, not a full week off.",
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
    description: "Five days across two of Chhattisgarh's least-crowded reserves — Achanakmar's tiger territory and Barnawapara's leopard and sloth bear forest. Dawn and dusk jeep safaris, naturalist-led walks, and stays inside or at the edge of the forest itself.",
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
    description: "A four-day circuit through Chhattisgarh's most significant temple sites — Dongargarh's hilltop Bamleshwari temple, the excavated 7th-century ruins of Sirpur, and the sacred river confluence at Rajim. Paced for reflection, not a checklist.",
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
    description: "Five easygoing days built around what actually works with kids in tow — boating on Gangrel Dam, a low-intensity jungle safari, and hands-on craft workshops with local Dhokra and terracotta artisans. Comfortable pacing, no early-morning treks.",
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
    description: "Three quiet days in a private forest cottage deep in sal woodland — candlelit dinners, a guided dawn nature walk, and very little else on the schedule by design. The state's smallest, most deliberately unplanned package.",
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

function hotel(partial: Partial<Hotel> & Pick<Hotel, "id" | "name" | "slug" | "hero_image">): Hotel {
  return {
    description: "",
    destination_id: null,
    address: null,
    latitude: null,
    longitude: null,
    star_rating: 4,
    price_range: "mid-range",
    starting_price: null,
    amenities: ["Free Wi-Fi", "Air conditioning", "In-house restaurant", "24-hour front desk", "Parking"],
    room_types: null,
    check_in: "12:00 PM",
    check_out: "10:00 AM",
    phone: null,
    email: null,
    website: null,
    booking_url: null,
    gallery: null,
    rating: 4.5,
    review_count: 18,
    meta_title: null,
    meta_description: null,
    is_featured: true,
    is_published: true,
    created_at: now,
    updated_at: now,
    ...partial,
  };
}

export const DEMO_HOTELS: Hotel[] = [
  hotel({
    id: "demo-hotel-babylon",
    name: "Babylon International",
    slug: "babylon-international-raipur",
    address: "Jail Road, Raipur",
    star_rating: 5,
    price_range: "luxury",
    starting_price: 6499,
    hero_image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
    description: "A full-service business hotel in central Raipur, close to the rail and air links most Chhattisgarh itineraries start from. The usual five-star amenities, with a rooftop restaurant that's become a genuine local dinner spot in its own right.",
  }),
  hotel({
    id: "demo-hotel-bastar-jungle",
    name: "Bastar Jungle Resort",
    slug: "bastar-jungle-resort-jagdalpur",
    address: "Near Kanger Valley, Jagdalpur",
    star_rating: 4,
    price_range: "mid-range",
    starting_price: 3499,
    hero_image: "https://images.unsplash.com/photo-1518733057094-95b53143d2a7?w=1200&q=80",
    description: "Cottage-style rooms set at the edge of the sal forest, a short drive from both Chitrakote Falls and the Kanger Valley cave systems. The obvious base for a Bastar-focused trip — book ahead during Bastar Dussehra in October.",
  }),
  hotel({
    id: "demo-hotel-mainpat-pines",
    name: "Mainpat Pines Cottage",
    slug: "mainpat-pines-cottage",
    address: "Sunset Point Road, Mainpat",
    star_rating: 3,
    price_range: "budget",
    starting_price: 1899,
    hero_image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=80",
    description: "Simple pine-wood cottages a short walk from Sunset Point, run by a family who've been on the plateau for two generations. No frills, but the coolest nights and clearest stars you'll get anywhere in the state.",
  }),
];

export const DEMO_BLOGS: Blog[] = [
  blog({
    id: "demo-blog-chitrakote",
    title: "Chasing the Monsoon at Chitrakote Falls",
    slug: "chasing-the-monsoon-at-chitrakote-falls",
    excerpt: "Why late September is the one window every photographer should plan around — and how to get the shot without the crowds.",
    hero_image: "https://images.unsplash.com/photo-1611223157162-e4cb1419a7d6?w=1200&q=80",
    content: `<p>Most visitors arrive at Chitrakote in the cool, dry comfort of December and leave assuming they've seen the falls at their best. They haven't. Chitrakote in December is a wide, quiet curtain of water — beautiful, but a fraction of itself.</p>
<p>Come back in late September, just as the monsoon starts to loosen its grip on the Indravati, and the same 300-metre horseshoe becomes a wall of ochre-brown water loud enough to feel in your chest from the viewing platform. Locals call it the "Niagara of India," and for the two or three weeks after the rains peak, it's not an exaggeration.</p>
<h2>Getting the shot without the crowd</h2>
<p>Arrive before 7am. The light comes in low and side-on across the gorge, and the mist thrown up by the falls catches it in a way that midday sun flattens completely. Boatmen start ferrying visitors across the pool below the falls by mid-morning — worth doing once, but not for photography.</p>
<h2>Where to stay</h2>
<p>Jagdalpur, about 38km away, has the region's most reliable guesthouses and is also the natural base for Kanger Valley and the Bastar tribal haats.</p>`,
  }),
  blog({
    id: "demo-blog-mainpat",
    title: "A Weekend in Mainpat, Chhattisgarh's Tibet",
    slug: "a-weekend-in-mainpat",
    excerpt: "Monasteries, misty pine forests, and a climate that feels borrowed from the Himalayas.",
    hero_image: "https://images.unsplash.com/photo-1633975529666-aaa15ceeb2a9?w=1200&q=80",
    content: `<p>Mainpat sits at roughly 1,100 metres on the Surguja plateau, and locals have called it "Chhattisgarh's Shimla" for decades. What most visitors don't expect is the reason for the pine forests and the maroon-robed monks: Mainpat is home to one of India's oldest Tibetan refugee settlements, established in 1962.</p>
<h2>The two days</h2>
<p>Day one is the settlement itself — the monastery, the small Tibetan market selling wool sweaters and momos, and Tiger Point, a cliff-edge lookout best reached an hour before sunset. Day two is for the waterfalls: Fish Point and Sunset Point, wooded and largely empty even in peak season.</p>
<p>Carry a jacket regardless of the month — Mainpat's nights run a good 8-10°C cooler than Ambikapur below it.</p>`,
  }),
  blog({
    id: "demo-blog-bastar-food",
    title: "Eating Your Way Through Bastar",
    slug: "eating-your-way-through-bastar",
    excerpt: "From red ant chutney to mahua-infused sweets — a first-timer's guide to tribal Chhattisgarh cuisine.",
    hero_image: "https://images.unsplash.com/photo-1763951719372-966cd0b75672?w=1200&q=80",
    content: `<p>Bastar's food doesn't show up on most "Indian cuisine" lists, and that's exactly why it's worth seeking out. This is forest food, built around what the sal and teak jungles actually provide, not what arrives by road.</p>
<h2>Start at a weekly haat</h2>
<p>Every district in Bastar runs a rotating weekly market — a haat — and it's the fastest way to see what's actually being eaten. Look for chapda chutney, made from red weaver ants and their eggs, tart and startlingly good on rice. Bamboo shoot curry, foraged and fermented locally, is another staple worth trying.</p>
<h2>Mahua, respectfully</h2>
<p>The mahua flower — fermented into a mild local liquor and also used in sweets — is central to Bastar's tribal economy and ceremony. Try it at a haat stall rather than a tourist-facing restaurant; the difference is real.</p>`,
  }),
];
