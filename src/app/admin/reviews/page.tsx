export const dynamic = 'force-dynamic';

import { createAdminClient } from "@/lib/supabase/admin";
import { Star } from "lucide-react";

export default async function AdminReviewsPage() {
  const admin = createAdminClient();
  const { data: reviews } = await admin.from("reviews").select("*").eq("is_approved", false).order("created_at", { ascending: false });

  return (
    <div className="p-8">
      <h1 className="text-2xl font-serif font-bold text-[#1a3d2b] mb-6">Review Moderation</h1>
      {!reviews || reviews.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-400">No pending reviews.</div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: review.rating }).map((_: unknown, i: number) => <Star key={i} size={12} className="fill-[#d4a017] text-[#d4a017]" />)}
                    </div>
                    <span className="text-sm font-medium text-[#1a3d2b]">{review.user_name}</span>
                    <span className="text-xs text-gray-400">{review.reviewable_type}</span>
                  </div>
                  {review.title && <h3 className="font-semibold text-[#1a3d2b] mb-1">{review.title}</h3>}
                  {review.content && <p className="text-gray-600 text-sm">{review.content}</p>}
                </div>
                <div className="flex gap-2 shrink-0">
                  <form action={`/api/admin/reviews/${review.id}/approve`} method="POST">
                    <button type="submit" className="bg-green-600 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors">Approve</button>
                  </form>
                  <form action={`/api/admin/reviews/${review.id}/reject`} method="POST">
                    <button type="submit" className="bg-red-500 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-red-600 transition-colors">Reject</button>
                  </form>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
