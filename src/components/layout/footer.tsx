"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Globe, MessageCircle, Tv, Send } from "lucide-react";
import { FOOTER_LINKS } from "@/data/navigation";
import { SalMotif } from "@/components/ui/sal-motif";
import { Eyebrow } from "@/components/ui/eyebrow";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage("Welcome aboard!");
        setEmail("");
      } else {
        throw new Error(data.error ?? "Failed to subscribe");
      }
    } catch (err: unknown) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <footer className="bg-ink text-paper relative overflow-hidden">
      <SalMotif
        className="pointer-events-none absolute -right-10 bottom-0 h-72 w-56 text-paper/[0.04]"
        dotColor="currentColor"
        strokeColor="currentColor"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr_1fr] gap-12">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <SalMotif className="h-5 w-4 text-brass-light" />
              <h3 className="text-2xl font-serif font-semibold text-paper">CG Travel</h3>
            </div>
            <Eyebrow className="mb-6">Field notes from Chhattisgarh</Eyebrow>

            <p className="text-3xl sm:text-4xl font-serif font-semibold text-paper mb-4">The dispatch.</p>
            <p className="text-paper/60 text-sm leading-relaxed mb-6 max-w-sm">
              Monthly editorial — hidden trails, best-time-to-visit intel, AI itinerary prompts and stays worth the drive.
            </p>

            {status === "success" ? (
              <p className="text-sm text-paper/80">{message}</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-sm">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-transparent border-b border-paper/30 px-1 py-2 text-sm text-paper placeholder-paper/40 focus:outline-none focus:border-rust"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex items-center justify-center gap-2 bg-rust text-paper text-sm font-medium px-6 py-2.5 rounded-sm hover:bg-rust-dark transition-colors disabled:opacity-70 shrink-0"
                >
                  <Send size={14} />
                  {status === "loading" ? "Subscribing..." : "Subscribe"}
                </button>
              </form>
            )}
            {status === "error" && <p className="mt-2 text-xs text-rust-light">{message}</p>}

            <div className="flex items-center gap-3 mt-8">
              <a href="#" className="p-2 bg-paper/10 rounded-sm hover:bg-rust transition-colors" aria-label="Instagram">
                <Globe size={16} />
              </a>
              <a href="#" className="p-2 bg-paper/10 rounded-sm hover:bg-rust transition-colors" aria-label="Facebook">
                <MessageCircle size={16} />
              </a>
              <a href="#" className="p-2 bg-paper/10 rounded-sm hover:bg-rust transition-colors" aria-label="YouTube">
                <Tv size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono font-medium text-brass-light/80 uppercase tracking-[0.2em] mb-4">Explore</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.Destinations.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-paper/80 hover:text-rust-light transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              {FOOTER_LINKS.Resources.slice(0, 2).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-paper/80 hover:text-rust-light transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono font-medium text-brass-light/80 uppercase tracking-[0.2em] mb-4">Company</h4>
            <ul className="space-y-3 mb-8">
              {FOOTER_LINKS.Company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-paper/80 hover:text-rust-light transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-sm text-paper/80 hover:text-rust-light transition-colors">
                  Contact
                </Link>
              </li>
            </ul>

            <div className="space-y-2 text-sm text-paper/50 font-mono">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-rust-light shrink-0" />
                <span>Raipur, Chhattisgarh, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-rust-light shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-rust-light shrink-0" />
                <span>hello@cgtravel.in</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-paper/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-paper/40 font-mono">
            &copy; {new Date().getFullYear()} CG Travel. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-paper/40">
            <Link href="/privacy" className="hover:text-paper/70 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-paper/70 transition-colors">Terms</Link>
            <Link href="/sitemap.xml" className="hover:text-paper/70 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
