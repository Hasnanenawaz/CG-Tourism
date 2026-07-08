export const dynamic = 'force-dynamic';

import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { Plus, Edit } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export default async function AdminPackagesPage() {
  const admin = createAdminClient();
  const { data: packages } = await admin.from("packages").select("id, name, slug, category, price, duration_days, is_published").order("created_at", { ascending: false });

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif font-bold text-[#1a3d2b]">Packages</h1>
        <Link href="/admin/packages/new" className="flex items-center gap-2 bg-[#1a3d2b] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#2d6a47] transition-colors">
          <Plus size={16} /> Add Package
        </Link>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {!packages || packages.length === 0 ? (
          <div className="p-8 text-center text-gray-400">No packages yet.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="text-left px-5 py-3">Name</th>
                <th className="text-left px-5 py-3">Category</th>
                <th className="text-left px-5 py-3">Duration</th>
                <th className="text-left px-5 py-3">Price</th>
                <th className="text-left px-5 py-3">Status</th>
                <th className="text-left px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {packages.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3 font-medium text-[#1a3d2b] max-w-xs truncate">{p.name}</td>
                  <td className="px-5 py-3 text-gray-500 capitalize">{p.category}</td>
                  <td className="px-5 py-3 text-gray-500">{p.duration_days}D</td>
                  <td className="px-5 py-3 font-medium text-[#1a3d2b]">{formatPrice(p.price)}</td>
                  <td className="px-5 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${p.is_published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>{p.is_published ? "Published" : "Draft"}</span></td>
                  <td className="px-5 py-3"><Link href={`/admin/packages/${p.id}`} className="text-[#1a3d2b] hover:text-[#2d6a47]"><Edit size={15} /></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
