import { createStaticClient } from "@/lib/supabase/static";
import type { SearchResult } from "@/lib/types";

export async function searchAll(query: string): Promise<SearchResult[]> {
  const supabase = createStaticClient();
  const results: SearchResult[] = [];

  const [destinations, packages, hotels, blogs] = await Promise.all([
    supabase
      .from("destinations")
      .select("id, name, slug, tagline, hero_image")
      .eq("is_published", true)
      .ilike("name", `%${query}%`)
      .limit(5),
    supabase
      .from("packages")
      .select("id, name, slug, short_description, hero_image")
      .eq("is_published", true)
      .ilike("name", `%${query}%`)
      .limit(5),
    supabase
      .from("hotels")
      .select("id, name, slug, description, hero_image")
      .eq("is_published", true)
      .ilike("name", `%${query}%`)
      .limit(5),
    supabase
      .from("blogs")
      .select("id, title, slug, excerpt, hero_image")
      .eq("is_published", true)
      .ilike("title", `%${query}%`)
      .limit(5),
  ]);

  (destinations.data ?? []).forEach((d) =>
    results.push({ type: "destination", id: d.id, title: d.name, slug: d.slug, excerpt: d.tagline ?? "", image: d.hero_image })
  );
  (packages.data ?? []).forEach((p) =>
    results.push({ type: "package", id: p.id, title: p.name, slug: p.slug, excerpt: p.short_description ?? "", image: p.hero_image })
  );
  (hotels.data ?? []).forEach((h) =>
    results.push({ type: "hotel", id: h.id, title: h.name, slug: h.slug, excerpt: h.description.slice(0, 100), image: h.hero_image })
  );
  (blogs.data ?? []).forEach((b) =>
    results.push({ type: "blog", id: b.id, title: b.title, slug: b.slug, excerpt: b.excerpt, image: b.hero_image })
  );

  return results;
}
