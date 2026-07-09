"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Search, MapPin, Wallet, Calendar, Users, Minus, Plus } from "lucide-react";
import { BUDGET_RANGES, TRAVEL_MONTHS } from "@/lib/constants";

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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1e2b1f] via-[#2d4a35] to-[#16211a]" />
      <Image
        src="https://images.unsplash.com/photo-1602298674761-700e96568f5f?w=1920&q=80"
        alt="Misty waterfall in a Chhattisgarh forest"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1e2b1f]/80 via-[#1e2b1f]/70 to-[#1e2b1f]/85" />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(60% 50% at 50% 45%, rgba(10,20,13,0.55) 0%, rgba(10,20,13,0) 70%)" }}
      />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
        <p className="text-[#e8a9a3] text-sm font-accent font-medium tracking-[0.2em] uppercase mb-4 animate-fade-in drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
          Discover the Hidden Gem of India
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif text-white font-bold leading-tight mb-6 animate-fade-in-up drop-shadow-[0_3px_10px_rgba(0,0,0,0.85)]">
          Waterfalls the world
          <span className="block italic font-normal text-[#d98b84]">hasn&apos;t discovered yet.</span>
        </h1>
        <p className="text-white/95 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          Editorial guides, verified stays, and an AI-powered planner for the wildest, oldest, and most cinematic corner of central India.
        </p>

        <div className="bg-white/90 backdrop-blur-md rounded-2xl lg:rounded-full shadow-2xl p-3 max-w-4xl mx-auto animate-fade-in-up">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1.3fr_1fr_1.3fr_auto] gap-2 items-stretch">
            <div className="relative flex items-center gap-2 px-4 py-2.5 lg:border-r border-gray-200">
              <MapPin size={16} className="text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Where to? Bastar, Mainpat..."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full bg-transparent text-sm focus:outline-none text-gray-700 placeholder-gray-400"
              />
            </div>

            <div className="relative flex items-center gap-2 px-4 py-2.5 lg:border-r border-gray-200">
              <Calendar size={16} className="text-gray-400 shrink-0" />
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full bg-transparent text-sm focus:outline-none text-gray-700 appearance-none cursor-pointer"
              >
                <option value="">Any month</option>
                {TRAVEL_MONTHS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-center gap-3 px-4 py-2.5 lg:border-r border-gray-200">
              <Users size={16} className="text-gray-400 shrink-0" />
              <button
                type="button"
                onClick={() => setPeople((p) => Math.max(1, p - 1))}
                className="text-gray-400 hover:text-[#1a3d2b] transition-colors"
                aria-label="Decrease guests"
              >
                <Minus size={14} />
              </button>
              <span className="text-sm text-gray-700 w-4 text-center">{people}</span>
              <button
                type="button"
                onClick={() => setPeople((p) => Math.min(20, p + 1))}
                className="text-gray-400 hover:text-[#1a3d2b] transition-colors"
                aria-label="Increase guests"
              >
                <Plus size={14} />
              </button>
            </div>

            <div className="relative flex items-center gap-2 px-4 py-2.5">
              <Wallet size={16} className="text-gray-400 shrink-0" />
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-transparent text-sm focus:outline-none text-gray-700 appearance-none cursor-pointer"
              >
                <option value="">Budget ₹</option>
                {BUDGET_RANGES.map((r) => (
                  <option key={r.label} value={`${r.min}-${r.max}`}>{r.label}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSearch}
              className="flex items-center justify-center gap-2 bg-[#16211a] text-white py-3 px-8 rounded-xl lg:rounded-full text-sm font-semibold tracking-wide hover:bg-[#1e2b1f] transition-colors"
            >
              <Search size={16} />
              SEARCH
            </button>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-8 text-white/90 text-sm drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
          <div className="text-center">
            <div className="text-2xl font-serif font-bold text-[#c9756f]">15+</div>
            <div>Destinations</div>
          </div>
          <div className="w-px h-10 bg-white/30" />
          <div className="text-center">
            <div className="text-2xl font-serif font-bold text-[#c9756f]">8+</div>
            <div>Packages</div>
          </div>
          <div className="w-px h-10 bg-white/30" />
          <div className="text-center">
            <div className="text-2xl font-serif font-bold text-[#c9756f]">500+</div>
            <div>Happy Travelers</div>
          </div>
        </div>
      </div>
    </section>
  );
}
