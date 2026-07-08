import { createStaticClient } from "@/lib/supabase/static";
import type { Event } from "@/lib/types";

export async function getAllEvents(): Promise<Event[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("is_published", true)
    .order("start_date", { ascending: true });
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getUpcomingEvents(limit = 6): Promise<Event[]> {
  const supabase = createStaticClient();
  const today = new Date().toISOString().split("T")[0];
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("is_published", true)
    .gte("start_date", today)
    .order("start_date", { ascending: true })
    .limit(limit);
  if (error) {
    const { data: fallback } = await supabase
      .from("events")
      .select("*")
      .eq("is_published", true)
      .limit(limit);
    return fallback ?? [];
  }
  return data ?? [];
}

export async function getEventBySlug(slug: string): Promise<Event | null> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();
  if (error) { console.error(error); return null; }
  return data;
}

export async function getFeaturedEvents(): Promise<Event[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("is_published", true)
    .eq("is_featured", true)
    .limit(6);
  if (error) { console.error(error); return []; }
  return data ?? [];
}
