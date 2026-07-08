import { createStaticClient } from "@/lib/supabase/static";
import type { Blog, BlogCategory } from "@/lib/types";

export async function getAllBlogs(): Promise<Blog[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("blogs")
    .select("*, category:blog_categories(id, name, slug, description)")
    .eq("is_published", true)
    .order("published_at", { ascending: false });
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getFeaturedBlogs(): Promise<Blog[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("blogs")
    .select("*, category:blog_categories(id, name, slug, description)")
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("published_at", { ascending: false })
    .limit(6);
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("blogs")
    .select("*, category:blog_categories(id, name, slug, description)")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();
  if (error) { console.error(error); return null; }
  return data;
}

export async function getBlogsByCategory(categorySlug: string): Promise<Blog[]> {
  const supabase = createStaticClient();
  const { data: category } = await supabase
    .from("blog_categories")
    .select("id")
    .eq("slug", categorySlug)
    .single();
  if (!category) return [];
  const { data, error } = await supabase
    .from("blogs")
    .select("*, category:blog_categories(id, name, slug, description)")
    .eq("is_published", true)
    .eq("category_id", category.id)
    .order("published_at", { ascending: false });
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getAllCategories(): Promise<BlogCategory[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("blog_categories")
    .select("*")
    .order("name");
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getBlogSlugs(): Promise<string[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("blogs")
    .select("slug")
    .eq("is_published", true);
  if (error) { console.error(error); return []; }
  return data?.map((b) => b.slug) ?? [];
}

export async function getRelatedBlogs(blogId: string, limit = 3): Promise<Blog[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("blogs")
    .select("*, category:blog_categories(id, name, slug, description)")
    .eq("is_published", true)
    .neq("id", blogId)
    .order("published_at", { ascending: false })
    .limit(limit);
  if (error) { console.error(error); return []; }
  return data ?? [];
}
