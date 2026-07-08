export const dynamic = 'force-dynamic';

import { createAdminClient } from "@/lib/supabase/admin";
import { formatDate } from "@/lib/utils";

export default async function AdminNewsletterPage() {
  const admin = createAdminClient();
  const { data: subscribers } = await admin.from("newsletter_subscribers").select("*").eq("is_active", true).order("subscribed_at", { ascending: false });

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#1a3d2b]">Newsletter Subscribers</h1>
          <p className="text-gray-500 text-sm">{subscribers?.length ?? 0} active subscribers</p>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {!subscribers || subscribers.length === 0 ? (
          <div className="p-8 text-center text-gray-400">No subscribers yet.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="text-left px-5 py-3">Email</th>
                <th className="text-left px-5 py-3">Name</th>
                <th className="text-left px-5 py-3">Subscribed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {subscribers.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3 text-[#1a3d2b]">{s.email}</td>
                  <td className="px-5 py-3 text-gray-500">{s.name ?? "-"}</td>
                  <td className="px-5 py-3 text-gray-400 text-xs">{formatDate(s.subscribed_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
