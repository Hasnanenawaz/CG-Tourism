import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { getAllEvents } from "@/lib/queries/events";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { formatDate } from "@/lib/utils";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Chhattisgarh Festivals & Events - Culture & Celebrations",
  description: "Experience vibrant festivals like Bastar Dussehra, Madai Festival, Rajim Kumbh Mela and more in Chhattisgarh.",
};

export default async function EventsPage() {
  const events = await getAllEvents();

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-[#1a3d2b] pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Events" }]} />
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mt-6 mb-3">Festivals &amp; Events</h1>
          <p className="text-white/70 text-lg max-w-2xl">Experience the vibrant culture and ancient traditions of Chhattisgarh through its festivals.</p>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {events.length === 0 ? (
            <div className="text-center py-20 text-gray-400">Events coming soon.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <Link key={event.id} href={`/events/${event.slug}`} className="group">
                  <div className="rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow">
                    <div className="relative h-52 overflow-hidden">
                      <Image src={event.hero_image ?? "/images/placeholder.jpg"} alt={event.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                      {event.category && (
                        <div className="absolute top-3 left-3">
                          <span className="bg-[#d4a017] text-white text-xs font-medium px-3 py-1 rounded-full capitalize">{event.category}</span>
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h2 className="font-serif text-lg font-bold text-[#1a3d2b] mb-2">{event.name}</h2>
                      <p className="text-gray-500 text-sm line-clamp-2 mb-3">{event.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-400">
                        {event.start_date && (
                          <span className="flex items-center gap-1"><Calendar size={12} />{formatDate(event.start_date)}</span>
                        )}
                        {event.venue && (
                          <span className="flex items-center gap-1"><MapPin size={12} />{event.venue}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
