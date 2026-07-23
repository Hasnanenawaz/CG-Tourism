"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Search, MapPin, Wallet, Calendar, Users, Minus, Plus } from "lucide-react";
import { BUDGET_RANGES, TRAVEL_MONTHS } from "@/lib/constants";
import { SalMotif } from "@/components/ui/sal-motif";

export function Hero() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");
  const [month, setMonth] = useState("");
  const [people, setPeople] = useState(2);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (destination) params.set("q", destination);
    if (budget) params.set("budget", budget);
    if (month) params.set("month", month);
    if (people) params.set("people", String(people));
    router.push(`/search?${params.toString()}`);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink">
      <Image
        src="https://images.unsplash.com/photo-1602298674761-700e96568f5f?w=1920&q=80"
        alt="Misty waterfall in a Chhattisgarh forest"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/55 to-ink" />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(60% 50% at 50% 40%, rgba(20,18,15,0.5) 0%, rgba(20,18,15,0) 70%)" }}
      />
      <SalMotif
        className="pointer-events-none absolute right-4 bottom-0 h-[85%] w-auto text-paper/[0.06] hidden lg:block"
        dotColor="currentColor"
        strokeColor="currentColor"
      />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-24">
        <div className="inline-flex items-center gap-2.5 mb-7 animate-fade-in rounded-full border border-brass-light/40 px-4 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-rust-light" />
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-brass-light">
            21.2787°N · 81.8661°E — Bastar &amp; beyond
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif text-paper font-semibold leading-[1.05] mb-6 animate-fade-in-up">
          Chhattisgarh, still
          <span className="block italic font-normal text-rust-light">unmapped by most of India.</span>
        </h1>
        <p className="text-paper/85 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up">
          Field-tested routes, verified stays, and an AI-powered planner for the waterfalls, cave systems, and Bastar tribal art you won&apos;t find in a guidebook.
        </p>

        <div className="bg-paper/95 backdrop-blur-md rounded-sm shadow-2xl p-3 max-w-4xl mx-auto animate-fade-in-up border border-ink/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1.3fr_1fr_1.3fr_auto] gap-2 items-stretch">
            <div className="relative flex items-center gap-2 px-4 py-2.5 lg:border-r border-ink/10">
              <MapPin size={16} className="text-ink/40 shrink-0" />
              <input
                type="text"
                placeholder="Where to? Bastar, Mainpat..."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full bg-transparent text-sm focus:outline-none text-charcoal placeholder-ink/40"
              />
            </div>

            <div className="relative flex items-center gap-2 px-4 py-2.5 lg:border-r border-ink/10">
              <Calendar size={16} className="text-ink/40 shrink-0" />
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full bg-transparent text-sm focus:outline-none text-charcoal appearance-none cursor-pointer"
              >
                <option value="">Any month</option>
                {TRAVEL_MONTHS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-center gap-3 px-4 py-2.5 lg:border-r border-ink/10">
              <Users size={16} className="text-ink/40 shrink-0" />
              <button
                type="button"
                onClick={() => setPeople((p) => Math.max(1, p - 1))}
                className="text-ink/40 hover:text-rust transition-colors"
                aria-label="Decrease guests"
              >
                <Minus size={14} />
              </button>
              <span className="text-sm text-charcoal w-4 text-center font-mono">{people}</span>
              <button
                type="button"
                onClick={() => setPeople((p) => Math.min(20, p + 1))}
                className="text-ink/40 hover:text-rust transition-colors"
                aria-label="Increase guests"
              >
                <Plus size={14} />
              </button>
            </div>

            <div className="relative flex items-center gap-2 px-4 py-2.5">
              <Wallet size={16} className="text-ink/40 shrink-0" />
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-transparent text-sm focus:outline-none text-charcoal appearance-none cursor-pointer"
              >
                <option value="">Budget ₹</option>
                {BUDGET_RANGES.map((r) => (
                  <option key={r.label} value={`${r.min}-${r.max}`}>{r.label}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSearch}
              className="flex items-center justify-center gap-2 bg-ink text-paper py-3 px-8 rounded-sm text-sm font-semibold tracking-wide hover:bg-sal transition-colors"
            >
              <Search size={16} />
              SEARCH
            </button>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-center gap-8 sm:gap-12 text-paper/80 text-xs font-mono uppercase tracking-wider">
          <div className="text-center">
            <div className="text-2xl font-serif font-semibold text-rust-light not-italic normal-case tracking-normal">44%</div>
            <div>Forest cover</div>
          </div>
          <div className="w-px h-10 bg-paper/20" />
          <div className="text-center">
            <div className="text-2xl font-serif font-semibold text-rust-light not-italic normal-case tracking-normal">4</div>
            <div>Tiger &amp; wildlife reserves</div>
          </div>
          <div className="w-px h-10 bg-paper/20" />
          <div className="text-center">
            <div className="text-2xl font-serif font-semibold text-rust-light not-italic normal-case tracking-normal">40+</div>
            <div>Waterfalls mapped</div>
          </div>
        </div>
      </div>
    </section>
  );
}
