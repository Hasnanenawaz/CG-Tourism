export const dynamic = 'force-dynamic';

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { LayoutDashboard, MapPin, Package, Hotel, BookOpen, Calendar, Star, Users, Settings, LogOut } from "lucide-react";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/destinations", label: "Destinations", icon: MapPin },
  { href: "/admin/packages", label: "Packages", icon: Package },
  { href: "/admin/hotels", label: "Hotels", icon: Hotel },
  { href: "/admin/blogs", label: "Blogs", icon: BookOpen },
  { href: "/admin/events", label: "Events", icon: Calendar },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/newsletter", label: "Newsletter", icon: Users },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  return (
    <div className="min-h-screen bg-gray-50 pt-16 flex">
      <aside className="w-64 bg-[#0f2318] text-white shrink-0 min-h-screen fixed top-16 left-0 bottom-0 overflow-y-auto z-40">
        <div className="p-6">
          <div className="text-lg font-bold text-white font-serif mb-1">Admin Panel</div>
          <div className="text-xs text-white/50">{user.email}</div>
        </div>
        <nav className="px-3 pb-6">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors text-sm mb-1">
              <item.icon size={16} />
              {item.label}
            </Link>
          ))}
          <form action="/auth/signout" method="POST">
            <Link href="/auth/login" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/50 hover:text-white hover:bg-white/10 transition-colors text-sm mt-4">
              <LogOut size={16} />
              Sign Out
            </Link>
          </form>
        </nav>
      </aside>
      <main className="flex-1 ml-64 min-h-screen">
        {children}
      </main>
    </div>
  );
}
