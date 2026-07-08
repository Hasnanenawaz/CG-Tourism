import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen pt-20 flex items-center justify-center bg-[#faf8f3] px-4">
      <div className="text-center">
        <div className="text-8xl font-serif font-bold text-[#1a3d2b]/10 mb-4">404</div>
        <h1 className="text-3xl font-serif font-bold text-[#1a3d2b] mb-3">Page Not Found</h1>
        <p className="text-gray-500 mb-8">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <Link href="/" className="bg-[#1a3d2b] text-white px-8 py-3 rounded-xl font-medium hover:bg-[#2d6a47] transition-colors">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
