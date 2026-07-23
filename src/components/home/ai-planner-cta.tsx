import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SalMotif } from "@/components/ui/sal-motif";

const EXAMPLE_QUERIES = [
  "Plan a 4-day Bastar trip under 15,000 INR",
  "Weekend in Mainpat for 2 people",
  "Chhattisgarh wildlife safari with family",
  "Pilgrimage circuit 5 days from Raipur",
];

export function AiPlannerCta() {
  return (
    <section className="py-20 bg-sal relative overflow-hidden">
      <SalMotif
        className="pointer-events-none absolute -left-16 top-0 h-full w-72 text-paper/[0.05] hidden lg:block"
      />

      <Reveal className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 border border-brass-light/40 rounded-full px-4 py-2 text-brass-light text-xs font-mono uppercase tracking-wider mb-6">
          <Sparkles size={14} />
          Powered by Gemini AI
        </div>

        <h2 className="text-3xl sm:text-5xl font-serif font-semibold text-paper mb-4">
          Let AI plan your perfect
          <span className="block italic font-normal text-rust-light">Chhattisgarh trip.</span>
        </h2>

        <p className="text-paper/70 text-lg mb-10 leading-relaxed">
          Tell us your preferences and our AI planner will create a customized day-by-day itinerary using verified local data.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {EXAMPLE_QUERIES.map((q) => (
            <Link
              key={q}
              href={`/ai-planner?q=${encodeURIComponent(q)}`}
              className="bg-paper/10 hover:bg-paper/20 text-paper text-sm px-4 py-2 rounded-sm border border-paper/20 hover:border-paper/40 transition-all"
            >
              {q}
            </Link>
          ))}
        </div>

        <Link
          href="/ai-planner"
          className="inline-flex items-center gap-2 bg-rust text-paper px-8 py-4 rounded-sm text-lg font-medium hover:bg-rust-dark transition-all"
        >
          <Sparkles size={20} />
          Try the AI Planner
          <ArrowRight size={20} />
        </Link>
      </Reveal>
    </section>
  );
}
