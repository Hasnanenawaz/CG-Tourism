import { createClient } from "@/lib/supabase/server";

export async function getGroundingData(query: string) {
  const supabase = await createClient();

  const [destinations, packages, hotels] = await Promise.all([
    supabase.from("destinations").select("name, slug, district, description, best_time_to_visit, how_to_reach, top_attractions, things_to_do, restaurants, travel_tips, nearest_airport, nearest_railway, distance_from_raipur, weather_info").eq("is_published", true),
    supabase.from("packages").select("name, slug, category, duration_days, price, highlights, inclusions, itinerary").eq("is_published", true),
    supabase.from("hotels").select("name, slug, destination_id, star_rating, price_range, starting_price, amenities").eq("is_published", true),
  ]);

  return {
    destinations: destinations.data ?? [],
    packages: packages.data ?? [],
    hotels: hotels.data ?? [],
    query,
  };
}
