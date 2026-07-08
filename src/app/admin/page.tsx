export const dynamic = 'force-dynamic';

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import Link from "next/link";
import { MapPin, Package, BookOpen, Calendar, Users, Star } from "lucide-react";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const admin = createAdminClient();

  const [destinations, packages, blogs, events, reviews, subscribers] = await Promise.all([
    admin.from("destinations").select("id", { count: "exact" }),
    admin.from("packages").select("id", { count: "exact" }),
    admin.from("blogs").select("id", { count: "exact" }),
    admin.from("events").select("id", { count: "exact" }),
    admin.from("reviews").select("id", { count: "exact" }).eq("is_approved", false),
    admin.from("newsletter_subscribers").select("id", { count: "exact" }).eq("is_active", true),
  ]);

  const stats = [
    { label: "Destinations", count: destinations.count ?? 0, icon: MapPin, href: "/admin/destinations" },
    { label: "Packages", count: packages.count ?? 0, icon: Package, href: "/admin/packages" },
    { label: "Blog Posts", count: blogs.count ?? 0, icon: BookOpen, href: "/admin/blogs" },
    { label: "Events", count: events.count ?? 0, icon: Calendar, href: "/admin/events" },
    { label: "Pending Reviews", count: reviews.count ?? 0, icon: Star, href: "/admin/reviews" },
    { label: "Subscribers", count: subscribers.count ?? 0, icon: Users, href: "/admin/newsletter" },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif font-bold text-[#1a3d2b] mb-2">Admin Dashboard</h1>
      <p className="text-gray-500 mb-8">Logged in as {user.email}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow flex items-center gap-4">
            <div className="w-12 h-12 bg-[#1a3d2b]/10 rounded-xl flex items-center justify-center">
              <s.icon size={22} className="text-[#1a3d2b]" />
            </div>
            <div>
              <div className="text-3xl font-bold text-[#1a3d2b]">{s.count}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { label: "Add Destination", href: "/admin/destinations/new" },
          { label: "Add Package", href: "/admin/packages/new" },
          { label: "Write Blog Post", href: "/admin/blogs/new" },
          { label: "Add Event", href: "/admin/events/new" },
          { label: "Add Hotel", href: "/admin/hotels/new" },
          { label: "Moderate Reviews", href: "/admin/reviews" },
        ].map((action) => (
          <Link key={action.href} href={action.href} className="bg-[#1a3d2b] text-white py-3 px-5 rounded-xl text-sm font-medium text-center hover:bg-[#2d6a47] transition-colors">
            {action.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
