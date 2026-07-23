import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen pt-20 flex items-center justify-center bg-paper px-4">
      <div className="text-center">
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-rust-dark mb-4">Off the mapped trail</p>
        <div className="text-8xl font-serif font-semibold text-sal/10 mb-4">404</div>
        <h1 className="text-3xl font-serif font-semibold text-sal mb-3">Page Not Found</h1>
        <p className="text-charcoal/60 mb-8">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <Link href="/" className="bg-ink text-paper px-8 py-3 rounded-sm font-medium hover:bg-sal transition-colors">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
