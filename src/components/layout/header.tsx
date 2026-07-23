"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, User } from "lucide-react";
import { NAV_LINKS } from "@/data/navigation";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { SalMotif } from "@/components/ui/sal-motif";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  const isHomepage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerBg = isHomepage && !isScrolled
    ? "bg-transparent"
    : "bg-ink shadow-lg";

  return (
    <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300", headerBg)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2.5 group">
            <SalMotif
              className="h-7 w-6 text-brass-light transition-transform group-hover:-translate-y-0.5"
              dotColor="currentColor"
              strokeColor="currentColor"
            />
            <span className="text-paper font-serif text-xl lg:text-2xl font-semibold tracking-tight">
              CG Travel
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-rust-light",
                  pathname === link.href ? "text-rust-light" : "text-paper/90"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link href="/search" className="text-paper/80 hover:text-paper transition-colors">
              <Search size={20} />
            </Link>
            {user ? (
              <Link
                href="/dashboard"
                className="flex items-center gap-2 text-sm font-medium text-paper/90 hover:text-paper transition-colors"
              >
                <User size={20} />
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="text-sm font-medium text-paper/90 hover:text-paper transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  href="/auth/register"
                  className="px-5 py-2 bg-rust text-paper text-sm font-semibold rounded-sm hover:bg-rust-dark transition-colors"
                >
                  Join
                </Link>
              </>
            )}
          </div>

          <button
            className="lg:hidden text-paper"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileOpen && (
        <div className="lg:hidden bg-ink border-t border-paper/10">
          <nav className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2 text-paper/90 hover:text-paper hover:bg-paper/10 rounded-sm transition-colors"
                onClick={() => setIsMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-paper/10">
              {user ? (
                <Link href="/dashboard" className="block px-3 py-2 text-paper/90 hover:text-paper" onClick={() => setIsMobileOpen(false)}>
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link href="/auth/login" className="block px-3 py-2 text-paper/90 hover:text-paper" onClick={() => setIsMobileOpen(false)}>
                    Sign in
                  </Link>
                  <Link href="/auth/register" className="block px-3 py-2 text-rust-light font-medium" onClick={() => setIsMobileOpen(false)}>
                    Join
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
