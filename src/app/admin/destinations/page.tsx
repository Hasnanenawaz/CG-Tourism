export const dynamic = 'force-dynamic';

import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { Plus, Edit, Eye } from "lucide-react";

export default async function AdminDestinationsPage() {
  const admin = createAdminClient();
  const { data: destinations } = await admin.from("destinations").select("id, name, slug, district, is_published, is_featured").order("sort_order");

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif font-bold text-[#1a3d2b]">Destinations</h1>
        <Link href="/admin/destinations/new" className="flex items-center gap-2 bg-[#1a3d2b] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#2d6a47] transition-colors">
          <Plus size={16} /> Add New
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {!destinations || destinations.length === 0 ? (
          <div className="p-8 text-center text-gray-400">No destinations yet. <Link href="/admin/destinations/new" className="text-[#1a3d2b] hover:underline">Add the first one.</Link></div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="text-left px-5 py-3">Name</th>
                <th className="text-left px-5 py-3">District</th>
                <th className="text-left px-5 py-3">Status</th>
                <th className="text-left px-5 py-3">Featured</th>
                <th className="text-left px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {destinations.map((d) => (
                <tr key={d.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 font-medium text-[#1a3d2b]">{d.name}</td>
                  <td className="px-5 py-3 text-gray-500">{d.district}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${d.is_published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {d.is_published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${d.is_featured ? "bg-[#d4a017]/10 text-[#d4a017]" : "bg-gray-100 text-gray-400"}`}>
                      {d.is_featured ? "Yes" : "No"}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <Link href={`/admin/destinations/${d.id}`} className="text-[#1a3d2b] hover:text-[#2d6a47]"><Edit size={15} /></Link>
                      <Link href={`/chhattisgarh/${d.slug}`} target="_blank" className="text-gray-400 hover:text-gray-600"><Eye size={15} /></Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
