"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, X, Send } from "lucide-react";

export function FloatingPlanner() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      window.location.href = `/ai-planner?q=${encodeURIComponent(query)}`;
    }
  };

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-fade-in-up">
          <div className="bg-[#1a3d2b] p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-[#c9756f]" />
              <span className="text-white font-medium text-sm">AI Trip Planner</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white">
              <X size={16} />
            </button>
          </div>
          <div className="p-4">
            <p className="text-gray-500 text-sm mb-3">Tell me what kind of trip you're planning:</p>
            <form onSubmit={handleSubmit}>
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. 4-day Bastar trip for a family of 4 under 20,000 INR"
                rows={3}
                className="w-full text-sm p-3 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[#1a3d2b] mb-3"
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#1a3d2b] text-white py-2.5 rounded-xl text-sm font-medium hover:bg-[#2d6a47] transition-colors"
              >
                <Send size={14} />
                Plan My Trip
              </button>
            </form>
            <Link
              href="/ai-planner"
              className="block text-center text-xs text-gray-400 hover:text-[#1a3d2b] mt-2 transition-colors"
            >
              Open full planner
            </Link>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2 bg-[#1a3d2b] text-white px-4 py-3 rounded-full shadow-lg hover:bg-[#2d6a47] transition-all hover:scale-105"
        aria-label="Open AI Trip Planner"
      >
        {isOpen ? <X size={20} /> : <Sparkles size={20} className="text-[#c9756f]" />}
        <span className="text-sm font-medium hidden sm:block">{isOpen ? "Close" : "AI Planner"}</span>
      </button>
    </>
  );
}
