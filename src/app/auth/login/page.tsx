"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { SalMotif } from "@/components/ui/sal-motif";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push("/dashboard");
      router.refresh();
    }
  };

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  };

  return (
    <div className="relative min-h-screen pt-20 bg-paper flex items-center justify-center px-4 overflow-hidden">
      <SalMotif className="pointer-events-none absolute -left-16 bottom-0 h-96 w-72 text-ink/[0.04] hidden lg:block" />
      <div className="relative z-10 bg-white border border-ink/10 p-8 w-full max-w-md">
        <h1 className="text-3xl font-serif font-semibold text-sal mb-2">Sign In</h1>
        <p className="text-charcoal/60 text-sm mb-6">Access your dashboard, wishlist, and bookings.</p>

        {error && (
          <div className="bg-rust/10 border border-rust/30 text-rust-dark text-sm rounded-sm p-3 mb-4">{error}</div>
        )}

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-charcoal/70 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-ink/15 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-rust"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal/70 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-ink/15 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-rust"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-ink text-paper py-3 rounded-sm font-medium hover:bg-sal transition-colors disabled:opacity-70"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-ink/10" />
          <span className="text-xs text-charcoal/40 font-mono uppercase tracking-wider">Or</span>
          <div className="flex-1 h-px bg-ink/10" />
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 border border-ink/15 rounded-sm py-3 text-sm font-medium hover:bg-paper-dim transition-colors"
        >
          Sign in with Google
        </button>

        <p className="text-center text-sm text-charcoal/60 mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/auth/register" className="text-rust font-medium hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
