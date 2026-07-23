"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { SalMotif } from "@/components/ui/sal-motif";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const supabase = createClient();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen pt-20 bg-paper flex items-center justify-center px-4 overflow-hidden">
      <SalMotif className="pointer-events-none absolute -right-16 bottom-0 h-96 w-72 text-ink/[0.04] hidden lg:block" />
      <div className="relative z-10 bg-white border border-ink/10 p-8 w-full max-w-md">
        <h1 className="text-3xl font-serif font-semibold text-sal mb-2">Create Account</h1>
        {success ? (
          <div className="bg-sal/10 border border-sal/30 text-sal rounded-sm p-4">
            Check your email to confirm your account.
          </div>
        ) : (
          <>
            {error && (
              <div className="bg-rust/10 border border-rust/30 text-rust-dark text-sm rounded-sm p-3 mb-4">{error}</div>
            )}
            <form onSubmit={handleRegister} className="space-y-4">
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
                  minLength={6}
                  className="w-full px-4 py-3 border border-ink/15 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-rust"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-ink text-paper py-3 rounded-sm font-medium hover:bg-sal transition-colors disabled:opacity-70"
              >
                {loading ? "Creating..." : "Create Account"}
              </button>
            </form>
            <p className="text-center text-sm text-charcoal/60 mt-6">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-rust font-medium hover:underline">
                Sign In
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
