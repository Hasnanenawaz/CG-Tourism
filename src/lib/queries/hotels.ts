import { createStaticClient } from "@/lib/supabase/static";
import type { Hotel } from "@/lib/types";

export async function getAllHotels(): Promise<Hotel[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("hotels")
    .select("*")
    .eq("is_published", true)
    .order("star_rating", { ascending: false });
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getHotelBySlug(slug: string): Promise<Hotel | null> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("hotels")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();
  if (error) { console.error(error); return null; }
  return data;
}

export async function getHotelsByDestination(destinationId: string): Promise<Hotel[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("hotels")
    .select("*")
    .eq("is_published", true)
    .eq("destination_id", destinationId)
    .order("star_rating", { ascending: false });
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getFeaturedHotels(): Promise<Hotel[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("hotels")
    .select("*")
    .eq("is_published", true)
    .eq("is_featured", true)
    .limit(8);
  if (error) { console.error(error); return []; }
  return data ?? [];
}
