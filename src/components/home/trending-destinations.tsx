import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import type { Destination } from "@/lib/types";

interface TrendingDestinationsProps {
  destinations: Destination[];
}

export function TrendingDestinations({ destinations }: TrendingDestinationsProps) {
  if (!destinations.length) return null;

  return (
    <section className="py-20 bg-[#faf8f3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[#b9544d] text-sm font-accent font-medium tracking-widest uppercase mb-2">
              Trending Now
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1a3d2b]">
              Places that stopped us
              <span className="block italic font-normal">mid-conversation.</span>
            </h2>
          </div>
          <Link
            href="/chhattisgarh"
            className="hidden sm:flex items-center gap-2 text-sm font-medium text-[#1a3d2b] hover:text-[#b9544d] transition-colors"
          >
            All destinations <ArrowRight size={16} />
          </Link>
        </Reveal>

        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
          {destinations.map((dest, i) => (
            <Reveal key={dest.id} delay={Math.min(i * 80, 320)} className="shrink-0 snap-start w-72 sm:w-80">
              <Link href={`/chhattisgarh/${dest.slug}`} className="group block">
                <div className="relative h-96 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-500">
                  <Image
                    src={dest.hero_image ?? "/images/placeholder.jpg"}
                    alt={dest.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 288px, 320px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-1 text-white/70 text-xs mb-1">
                      <MapPin size={12} />
                      {dest.district}
                    </div>
                    <h3 className="text-white font-serif text-xl font-bold mb-1">{dest.name}</h3>
                    {dest.tagline && (
                      <p className="text-white/70 text-sm line-clamp-2">{dest.tagline}</p>
                    )}
                    <span className="mt-3 inline-flex items-center gap-1 text-[#c9756f] text-xs font-medium group-hover:gap-2 transition-all">
                      Explore <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Link
          href="/chhattisgarh"
          className="mt-6 flex sm:hidden items-center justify-center gap-2 text-sm font-medium text-[#1a3d2b] hover:text-[#b9544d] transition-colors"
        >
          View All Destinations <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
