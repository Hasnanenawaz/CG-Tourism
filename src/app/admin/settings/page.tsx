export const dynamic = 'force-dynamic';

export default function AdminSettingsPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-serif font-bold text-[#1a3d2b] mb-6">Settings</h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-serif text-lg font-bold text-[#1a3d2b] mb-4">Site Configuration</h2>
        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <span>Site Name</span>
            <span className="font-medium text-[#1a3d2b]">Chhattisgarh Travel</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <span>Admin Email</span>
            <span className="font-medium text-[#1a3d2b]">Configured in Supabase</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <span>AI Planner</span>
            <span className="font-medium text-green-600">Active (Gemini 2.0 Flash)</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <span>Database</span>
            <span className="font-medium text-green-600">Connected (Supabase)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
