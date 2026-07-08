import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { getAllDestinations } from "@/lib/queries/destinations";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/constants";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Chhattisgarh Destinations - Explore All Places to Visit",
  description: "Discover 15+ must-visit destinations in Chhattisgarh including Chitrakote Falls, Mainpat, Kanger Valley, Jagdalpur and more.",
  alternates: { canonical: `${SITE_URL}/chhattisgarh` },
};

export default async function ChhattisgarPage() {
  const destinations = await getAllDestinations();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Chhattisgarh Destinations",
    description: "Explore all tourist destinations in Chhattisgarh, India",
    url: `${SITE_URL}/chhattisgarh`,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="min-h-screen pt-20">
        <section className="bg-[#1a3d2b] pt-16 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={[{ label: "Destinations" }]} />
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mt-6 mb-3">
              Explore Chhattisgarh
            </h1>
            <p className="text-white/70 text-lg max-w-2xl">
              From ancient tribal heartlands to pristine waterfalls, discover the diverse landscapes and cultures of Chhattisgarh.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {destinations.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-400">Destinations coming soon. Check back after setting up Supabase.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {destinations.map((dest) => (
                  <Link key={dest.id} href={`/chhattisgarh/${dest.slug}`} className="group">
                    <div className="rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                      <div className="relative h-52 overflow-hidden">
                        <Image
                          src={dest.hero_image ?? "/images/placeholder.jpg"}
                          alt={dest.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                        {dest.is_featured && (
                          <div className="absolute top-3 left-3">
                            <span className="bg-[#d4a017] text-white text-xs font-medium px-3 py-1 rounded-full">Featured</span>
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <div className="flex items-center gap-1 text-gray-400 text-xs mb-1">
                          <MapPin size={12} />
                          {dest.district}
                        </div>
                        <h2 className="font-serif text-lg font-bold text-[#1a3d2b] mb-1">{dest.name}</h2>
                        {dest.tagline && <p className="text-gray-500 text-sm line-clamp-2">{dest.tagline}</p>}
                        <span className="mt-2 inline-flex items-center gap-1 text-[#d4a017] text-xs font-medium">
                          Explore <ArrowRight size={12} />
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
    </>
  );
}
