import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const EXAMPLE_QUERIES = [
  "Plan a 4-day Bastar trip under 15,000 INR",
  "Weekend in Mainpat for 2 people",
  "Chhattisgarh wildlife safari with family",
  "Pilgrimage circuit 5 days from Raipur",
];

export function AiPlannerCta() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#1e2b1f] via-[#2d6a47] to-[#1e2b1f] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#b9544d] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <Reveal className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 text-white/80 text-sm font-accent mb-6">
          <Sparkles size={16} className="text-[#c9756f]" />
          Powered by Gemini AI
        </div>

        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-4">
          Let AI plan your perfect
          <span className="block italic font-normal text-[#c9756f]">Chhattisgarh trip.</span>
        </h2>

        <p className="text-white/70 text-lg mb-10 leading-relaxed">
          Tell us your preferences and our AI planner will create a customized day-by-day itinerary using verified local data.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {EXAMPLE_QUERIES.map((q) => (
            <Link
              key={q}
              href={`/ai-planner?q=${encodeURIComponent(q)}`}
              className="bg-white/10 hover:bg-white/20 text-white text-sm px-4 py-2 rounded-full border border-white/20 hover:border-white/40 hover:scale-105 transition-all"
            >
              {q}
            </Link>
          ))}
        </div>

        <Link
          href="/ai-planner"
          className="inline-flex items-center gap-2 bg-[#b9544d] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-[#9c433d] hover:scale-105 transition-all"
        >
          <Sparkles size={20} />
          Try the AI Planner
          <ArrowRight size={20} />
        </Link>
      </Reveal>
    </section>
  );
}
