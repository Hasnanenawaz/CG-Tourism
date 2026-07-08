import { createStaticClient } from "@/lib/supabase/static";
import type { Package } from "@/lib/types";

export async function getAllPackages(): Promise<Package[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getFeaturedPackages(): Promise<Package[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .eq("is_published", true)
    .eq("is_featured", true)
    .limit(6);
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getPackageBySlug(slug: string): Promise<Package | null> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();
  if (error) { console.error(error); return null; }
  return data;
}

export async function getPackagesByCategory(category: string): Promise<Package[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .eq("is_published", true)
    .eq("category", category)
    .order("created_at", { ascending: false });
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getPackageSlugs(): Promise<string[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("packages")
    .select("slug")
    .eq("is_published", true);
  if (error) { console.error(error); return []; }
  return data?.map((p) => p.slug) ?? [];
}
