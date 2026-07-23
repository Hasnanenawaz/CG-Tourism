import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { Destination } from "@/lib/types";

interface HiddenGemsProps {
  destinations: Destination[];
}

export function HiddenGems({ destinations }: HiddenGemsProps) {
  if (!destinations.length) return null;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-14">
          <Eyebrow tone="light" className="justify-center mb-2">Off the beaten path</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-sal">
            Loved by travelers who don&apos;t
            <span className="block italic font-normal">do beaten paths.</span>
          </h2>
          <p className="text-charcoal/50 mt-3 max-w-xl mx-auto">
            Discover destinations most travelers never find - ancient ruins, secret waterfalls, and untouched wilderness.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {destinations.slice(0, 3).map((dest, i) => (
            <Reveal key={dest.id} delay={i * 100} className={i === 0 ? "md:row-span-2 min-h-[500px]" : "min-h-56"}>
              <Link
                href={`/chhattisgarh/${dest.slug}`}
                className="group relative block h-full overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-500 border border-ink/10"
              >
                <Image
                  src={dest.hero_image ?? "/images/placeholder.jpg"}
                  alt={dest.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-paper font-serif text-2xl font-semibold mb-1">{dest.name}</h3>
                  {dest.tagline && (
                    <p className="text-paper/70 text-sm mb-3">{dest.tagline}</p>
                  )}
                  <span className="inline-flex items-center gap-1 text-rust-light text-sm font-medium group-hover:gap-2 transition-all">
                    Discover More <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
