export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#faf8f3]">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-[#1a3d2b] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-400 text-sm">Loading...</p>
      </div>
    </div>
  );
}
