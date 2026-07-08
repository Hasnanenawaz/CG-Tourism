import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, ArrowRight } from "lucide-react";
import { getAllHotels } from "@/lib/queries/hotels";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { formatPrice } from "@/lib/utils";
import { SITE_URL } from "@/lib/constants";

export const revalidate = 86400;
export const metadata: Metadata = {
  title: "Hotels in Chhattisgarh - Best Accommodation Options",
  description: "Find the best hotels in Raipur, Jagdalpur, Mainpat, Kawardha and across Chhattisgarh. From budget stays to luxury resorts.",
  alternates: { canonical: `${SITE_URL}/hotels` },
};

export default async function HotelsPage() {
  const hotels = await getAllHotels();

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-[#1a3d2b] pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Hotels" }]} />
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mt-6 mb-3">Hotels in Chhattisgarh</h1>
          <p className="text-white/70 text-lg max-w-2xl">From heritage palace stays to comfortable budget options, find your perfect accommodation across Chhattisgarh.</p>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {hotels.length === 0 ? (
            <div className="text-center py-20 text-gray-400">Hotels coming soon after Supabase setup.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {hotels.map((hotel) => (
                <Link key={hotel.id} href={`/hotels/${hotel.slug}`} className="group rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="relative h-52 overflow-hidden">
                    <Image src={hotel.hero_image ?? "/images/placeholder.jpg"} alt={hotel.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                    {hotel.price_range && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-white/90 text-[#1a3d2b] text-xs font-medium px-3 py-1 rounded-full capitalize">{hotel.price_range}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-1 mb-1">
                      {Array.from({ length: hotel.star_rating ?? 0 }).map((_, i) => (
                        <Star key={i} size={12} className="fill-[#d4a017] text-[#d4a017]" />
                      ))}
                    </div>
                    <h2 className="font-serif text-lg font-bold text-[#1a3d2b] mb-1">{hotel.name}</h2>
                    {hotel.address && (
                      <div className="flex items-center gap-1 text-gray-400 text-xs mb-2">
                        <MapPin size={11} /> {hotel.address}
                      </div>
                    )}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      {hotel.starting_price ? (
                        <div>
                          <div className="text-lg font-bold text-[#1a3d2b]">{formatPrice(hotel.starting_price)}</div>
                          <span className="text-xs text-gray-400">per night</span>
                        </div>
                      ) : <div />}
                      <span className="flex items-center gap-1 text-[#d4a017] text-xs font-medium">
                        View <ArrowRight size={12} />
                      </span>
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
