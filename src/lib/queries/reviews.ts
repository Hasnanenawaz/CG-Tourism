import { createStaticClient } from "@/lib/supabase/static";
import type { Review } from "@/lib/types";

export async function getReviewsForItem(
  type: string,
  id: string
): Promise<Review[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("reviewable_type", type)
    .eq("reviewable_id", id)
    .eq("is_approved", true)
    .order("created_at", { ascending: false });
  if (error) { console.error(error); return []; }
  return data ?? [];
}

export async function getAllApprovedReviews(): Promise<Review[]> {
  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("is_approved", true)
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) { console.error(error); return []; }
  return data ?? [];
}
