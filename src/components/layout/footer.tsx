"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Globe, MessageCircle, Tv, Send } from "lucide-react";
import { FOOTER_LINKS } from "@/data/navigation";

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
    <footer className="bg-[#1e2b1f] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr_1fr] gap-12">
          <div>
            <h3 className="text-2xl font-serif font-bold text-white mb-1">CG Travel</h3>
            <p className="text-xs text-white/40 tracking-widest uppercase mb-6">Travel Intelligence</p>

            <p className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">The dispatch.</p>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              Monthly editorial — hidden trails, best-time-to-visit intel, AI itinerary prompts and stays worth the drive.
            </p>

            {status === "success" ? (
              <p className="text-sm text-white/80">{message}</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-sm">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-transparent border-b border-white/30 px-1 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#b9544d]"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex items-center justify-center gap-2 bg-[#b9544d] text-white text-sm font-medium px-6 py-2.5 rounded-full hover:bg-[#9c433d] transition-colors disabled:opacity-70 shrink-0"
                >
                  <Send size={14} />
                  {status === "loading" ? "Subscribing..." : "Subscribe"}
                </button>
              </form>
            )}
            {status === "error" && <p className="mt-2 text-xs text-red-300">{message}</p>}

            <div className="flex items-center gap-3 mt-8">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-[#b9544d] transition-colors" aria-label="Instagram">
                <Globe size={16} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-[#b9544d] transition-colors" aria-label="Facebook">
                <MessageCircle size={16} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-[#b9544d] transition-colors" aria-label="YouTube">
                <Tv size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white/50 uppercase tracking-[0.2em] mb-4">Explore</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.Destinations.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/80 hover:text-[#c9756f] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              {FOOTER_LINKS.Resources.slice(0, 2).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/80 hover:text-[#c9756f] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white/50 uppercase tracking-[0.2em] mb-4">Company</h4>
            <ul className="space-y-3 mb-8">
              {FOOTER_LINKS.Company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/80 hover:text-[#c9756f] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-sm text-white/80 hover:text-[#c9756f] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>

            <div className="space-y-2 text-sm text-white/50">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-[#c9756f] shrink-0" />
                <span>Raipur, Chhattisgarh, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-[#c9756f] shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-[#c9756f] shrink-0" />
                <span>hello@cgtravel.in</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} CG Travel. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-white/40">
            <Link href="/privacy" className="hover:text-white/70 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white/70 transition-colors">Terms</Link>
            <Link href="/sitemap.xml" className="hover:text-white/70 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
