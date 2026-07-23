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
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-80 bg-paper shadow-2xl border border-ink/10 overflow-hidden animate-fade-in-up">
          <div className="bg-ink p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-rust-light" />
              <span className="text-paper font-medium text-sm">AI Trip Planner</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-paper/70 hover:text-paper">
              <X size={16} />
            </button>
          </div>
          <div className="p-4">
            <p className="text-charcoal/60 text-sm mb-3">Tell me what kind of trip you're planning:</p>
            <form onSubmit={handleSubmit}>
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. 4-day Bastar trip for a family of 4 under 20,000 INR"
                rows={3}
                className="w-full text-sm p-3 border border-ink/15 bg-white rounded-sm resize-none focus:outline-none focus:ring-2 focus:ring-rust mb-3"
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-ink text-paper py-2.5 rounded-sm text-sm font-medium hover:bg-sal transition-colors"
              >
                <Send size={14} />
                Plan My Trip
              </button>
            </form>
            <Link
              href="/ai-planner"
              className="block text-center text-xs text-charcoal/40 hover:text-sal mt-2 transition-colors"
            >
              Open full planner
            </Link>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2 bg-rust text-paper px-4 py-3 rounded-sm shadow-lg hover:bg-rust-dark transition-all"
        aria-label="Open AI Trip Planner"
      >
        {isOpen ? <X size={20} /> : <Sparkles size={20} />}
        <span className="text-sm font-medium hidden sm:block">{isOpen ? "Close" : "AI Planner"}</span>
      </button>
    </>
  );
}
