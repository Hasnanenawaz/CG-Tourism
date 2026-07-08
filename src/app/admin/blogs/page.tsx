export const dynamic = 'force-dynamic';

import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { Plus, Edit, Eye } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function AdminBlogsPage() {
  const admin = createAdminClient();
  const { data: blogs } = await admin.from("blogs").select("id, title, slug, author_name, is_published, published_at").order("created_at", { ascending: false });

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif font-bold text-[#1a3d2b]">Blog Posts</h1>
        <Link href="/admin/blogs/new" className="flex items-center gap-2 bg-[#1a3d2b] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#2d6a47] transition-colors">
          <Plus size={16} /> Write Post
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {!blogs || blogs.length === 0 ? (
          <div className="p-8 text-center text-gray-400">No blog posts yet. <Link href="/admin/blogs/new" className="text-[#1a3d2b] hover:underline">Write the first one.</Link></div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="text-left px-5 py-3">Title</th>
                <th className="text-left px-5 py-3">Author</th>
                <th className="text-left px-5 py-3">Status</th>
                <th className="text-left px-5 py-3">Published</th>
                <th className="text-left px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {blogs.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 font-medium text-[#1a3d2b] max-w-xs truncate">{b.title}</td>
                  <td className="px-5 py-3 text-gray-500">{b.author_name}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${b.is_published ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {b.is_published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-gray-400 text-xs">{b.published_at ? formatDate(b.published_at) : "-"}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <Link href={`/admin/blogs/${b.id}`} className="text-[#1a3d2b] hover:text-[#2d6a47]"><Edit size={15} /></Link>
                      {b.is_published && <Link href={`/blog/${b.slug}`} target="_blank" className="text-gray-400 hover:text-gray-600"><Eye size={15} /></Link>}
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
