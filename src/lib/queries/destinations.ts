import { createStaticClient } from "@/lib/supabase/static";
import type { Destination } from "@/lib/types";

export async function getAllDestinations(): Promise<Destination[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getFeaturedDestinations(): Promise<Destination[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*")
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("sort_order", { ascending: true })
    .limit(8);
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getTrendingDestinations(): Promise<Destination[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*")
    .eq("is_published", true)
    .eq("is_trending", true)
    .order("sort_order", { ascending: true })
    .limit(10);
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getDestinationBySlug(slug: string): Promise<Destination | null> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();
  if (error) { console.error(error); return null; }
  return data;
}

export async function getNearbyDestinations(district: string, excludeId: string): Promise<Destination[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*")
    .eq("is_published", true)
    .eq("district", district)
    .neq("id", excludeId)
    .limit(4);
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getDestinationSlugs(): Promise<string[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("slug")
    .eq("is_published", true);
  if (error) { console.error(error); return []; }
  return data?.map((d) => d.slug) ?? [];
}
