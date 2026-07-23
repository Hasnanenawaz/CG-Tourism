export const dynamic = 'force-dynamic';

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { User, Heart, Star } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  return (
    <div className="min-h-screen pt-20 bg-paper">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-3xl font-serif font-semibold text-sal mb-2">My Dashboard</h1>
        <p className="text-charcoal/60 mb-8">Welcome back, {user.email}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-5 border border-ink/10 text-center">
            <User size={24} className="text-rust mx-auto mb-2" />
            <div className="text-2xl font-serif font-semibold text-ink">0</div>
            <div className="text-xs font-mono uppercase tracking-wider text-charcoal/50">Bookings</div>
          </div>
          <div className="bg-white p-5 border border-ink/10 text-center">
            <Heart size={24} className="text-sal mx-auto mb-2" />
            <div className="text-2xl font-serif font-semibold text-ink">0</div>
            <div className="text-xs font-mono uppercase tracking-wider text-charcoal/50">Wishlist Items</div>
          </div>
          <div className="bg-white p-5 border border-ink/10 text-center">
            <Star size={24} className="text-brass mx-auto mb-2" />
            <div className="text-2xl font-serif font-semibold text-ink">0</div>
            <div className="text-xs font-mono uppercase tracking-wider text-charcoal/50">Reviews</div>
          </div>
        </div>

        <div className="bg-white p-6 border border-ink/10">
          <h2 className="font-serif text-xl font-semibold text-sal mb-3">Account Details</h2>
          <div className="text-sm text-charcoal/70 space-y-2">
            <div><strong className="text-ink">Email:</strong> {user.email}</div>
            <div><strong className="text-ink">Member since:</strong> <span className="font-mono">{new Date(user.created_at).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
