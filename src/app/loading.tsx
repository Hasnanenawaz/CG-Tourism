export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-paper">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-ink border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-charcoal/40 text-xs font-mono uppercase tracking-wider">Loading...</p>
      </div>
    </div>
  );
}
