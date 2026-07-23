import { Star } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";

const AVATAR_COLORS = ["#c1502e", "#2f4a34", "#b08d3e", "#3a4a6b"];

function initials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    trip: "Bastar Tribal Explorer",
    rating: 5,
    quote: "The Chitrakote Falls at sunset was one of the most beautiful things I have ever witnessed. Our guide's knowledge of tribal culture made the experience deeply meaningful.",
  },
  {
    name: "Rahul Verma",
    location: "Bangalore",
    trip: "Mainpat Weekend Getaway",
    rating: 5,
    quote: "Mainpat surprised me completely. The Tibetan colony, the waterfalls, the cool climate - it felt like a different world entirely. Will definitely come back.",
  },
  {
    name: "Deepa Nair",
    location: "Chennai",
    trip: "Wildlife Safari Package",
    rating: 5,
    quote: "Saw a tiger on our second day at Achanakmar. The team was professional, the resorts were comfortable, and the overall experience was flawless.",
  },
  {
    name: "Amit Patel",
    location: "Pune",
    trip: "Pilgrimage Circuit",
    rating: 5,
    quote: "Dongargarh and Dantewada temples left a profound impact on us. The spiritual energy of Chhattisgarh is unlike anything else. Perfectly organized trip.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-14">
          <Eyebrow tone="light" className="justify-center mb-2">Traveler stories</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-sal">
            What our guests say
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 90}
              className="bg-white p-6 shadow-sm border border-ink/10 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="fill-rust text-rust" />
                ))}
              </div>
              <p className="text-charcoal/70 text-sm leading-relaxed mb-5 italic">&quot;{t.quote}&quot;</p>
              <div className="flex items-center gap-3 border-t border-ink/10 pt-4">
                <div
                  className="flex items-center justify-center w-9 h-9 rounded-full text-paper text-xs font-mono font-semibold shrink-0"
                  style={{ backgroundColor: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
                >
                  {initials(t.name)}
                </div>
                <div>
                  <div className="font-semibold text-sal text-sm">{t.name}</div>
                  <div className="text-xs text-charcoal/40">{t.location}</div>
                  <div className="text-xs text-rust mt-0.5">{t.trip}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
