export const dynamic = 'force-dynamic';

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { User, Heart, Star } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  return (
    <div className="min-h-screen pt-20 bg-[#faf8f3]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-3xl font-serif font-bold text-[#1a3d2b] mb-2">My Dashboard</h1>
        <p className="text-gray-500 mb-8">Welcome back, {user.email}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 border border-gray-100 text-center">
            <User size={24} className="text-[#1a3d2b] mx-auto mb-2" />
            <div className="text-2xl font-bold text-[#1a3d2b]">0</div>
            <div className="text-sm text-gray-500">Bookings</div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100 text-center">
            <Heart size={24} className="text-[#1a3d2b] mx-auto mb-2" />
            <div className="text-2xl font-bold text-[#1a3d2b]">0</div>
            <div className="text-sm text-gray-500">Wishlist Items</div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100 text-center">
            <Star size={24} className="text-[#1a3d2b] mx-auto mb-2" />
            <div className="text-2xl font-bold text-[#1a3d2b]">0</div>
            <div className="text-sm text-gray-500">Reviews</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <h2 className="font-serif text-xl font-bold text-[#1a3d2b] mb-3">Account Details</h2>
          <div className="text-sm text-gray-600 space-y-2">
            <div><strong>Email:</strong> {user.email}</div>
            <div><strong>Member since:</strong> {new Date(user.created_at).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
