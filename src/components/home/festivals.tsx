import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import type { Event } from "@/lib/types";

interface FestivalsProps {
  events: Event[];
}

export function Festivals({ events }: FestivalsProps) {
  if (!events.length) return null;

  return (
    <section className="py-20 bg-[#1e2b1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[#b9544d] text-sm font-accent font-medium tracking-widest uppercase mb-2">
              Culture & Celebrations
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              Festivals & Events
            </h2>
          </div>
          <Link
            href="/events"
            className="hidden sm:flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors"
          >
            View All <ArrowRight size={16} />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.slice(0, 6).map((event, i) => (
            <Reveal key={event.id} delay={Math.min(i * 80, 320)}>
            <Link href={`/events/${event.slug}`} className="group block">
              <div className="bg-white/10 hover:bg-white/20 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-48">
                  <Image
                    src={event.hero_image ?? "/images/placeholder.jpg"}
                    alt={event.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {event.category && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#b9544d] text-white text-xs font-medium px-3 py-1 rounded-full capitalize">
                        {event.category}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="text-white font-serif text-lg font-bold mb-2">{event.name}</h3>
                  <p className="text-white/60 text-sm line-clamp-2 mb-3">{event.description}</p>
                  <div className="flex items-center gap-4 text-xs text-white/50">
                    {event.start_date && (
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> {formatDate(event.start_date)}
                      </span>
                    )}
                    {event.venue && (
                      <span className="flex items-center gap-1">
                        <MapPin size={12} /> {event.venue}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
