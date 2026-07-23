import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, ArrowRight } from "lucide-react";
import { getAllHotels } from "@/lib/queries/hotels";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { formatPrice } from "@/lib/utils";
import { SITE_URL } from "@/lib/constants";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { SalMotif } from "@/components/ui/sal-motif";
import { DEMO_HOTELS } from "@/data/demo-content";

export const revalidate = 86400;
export const metadata: Metadata = {
  title: "Hotels in Chhattisgarh - Best Accommodation Options",
  description: "Find the best hotels in Raipur, Jagdalpur, Mainpat, Kawardha and across Chhattisgarh. From budget stays to luxury resorts.",
  alternates: { canonical: `${SITE_URL}/hotels` },
};

export default async function HotelsPage() {
  const data = await getAllHotels();
  const hotels = data.length ? data : DEMO_HOTELS;

  return (
    <div className="min-h-screen pt-20">
      <section className="relative overflow-hidden bg-sal pt-16 pb-12">
        <SalMotif className="pointer-events-none absolute -right-10 bottom-0 h-72 w-56 text-paper/[0.05]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Hotels" }]} />
          <Eyebrow className="mt-6 mb-2">Verified stays</Eyebrow>
          <h1 className="text-4xl sm:text-5xl font-serif font-semibold text-paper mb-3">Hotels in Chhattisgarh</h1>
          <p className="text-paper/70 text-lg max-w-2xl">From heritage palace stays to comfortable budget options, find your perfect accommodation across Chhattisgarh.</p>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {hotels.length === 0 ? (
            <div className="text-center py-20 text-charcoal/50">Hotels coming soon after Supabase setup.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {hotels.map((hotel, i) => (
                <Reveal key={hotel.id} delay={Math.min(i * 60, 300)}>
                  <Link href={`/hotels/${hotel.slug}`} className="group block border border-ink/10 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="relative h-52 overflow-hidden">
                      <Image src={hotel.hero_image ?? "/images/placeholder.jpg"} alt={hotel.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                      {hotel.price_range && (
                        <div className="absolute top-4 left-4">
                          <span className="bg-paper/90 text-sal text-xs font-mono font-medium px-3 py-1 rounded-sm capitalize">{hotel.price_range}</span>
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-1 mb-1">
                        {Array.from({ length: hotel.star_rating ?? 0 }).map((_, i) => (
                          <Star key={i} size={12} className="fill-brass text-brass" />
                        ))}
                      </div>
                      <h2 className="font-serif text-lg font-semibold text-sal mb-1">{hotel.name}</h2>
                      {hotel.address && (
                        <div className="flex items-center gap-1 text-charcoal/50 text-xs mb-2">
                          <MapPin size={11} /> {hotel.address}
                        </div>
                      )}
                      <div className="flex items-center justify-between pt-3 border-t border-ink/10">
                        {hotel.starting_price ? (
                          <div>
                            <div className="text-lg font-mono font-semibold text-sal">{formatPrice(hotel.starting_price)}</div>
                            <span className="text-xs text-charcoal/40">per night</span>
                          </div>
                        ) : <div />}
                        <span className="flex items-center gap-1 text-rust text-xs font-medium">
                          View <ArrowRight size={12} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
