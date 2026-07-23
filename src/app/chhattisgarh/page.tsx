import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { getAllDestinations } from "@/lib/queries/destinations";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/constants";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { SalMotif } from "@/components/ui/sal-motif";
import { DEMO_DESTINATIONS } from "@/data/demo-content";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Chhattisgarh Destinations - Explore All Places to Visit",
  description: "Discover 15+ must-visit destinations in Chhattisgarh including Chitrakote Falls, Mainpat, Kanger Valley, Jagdalpur and more.",
  alternates: { canonical: `${SITE_URL}/chhattisgarh` },
};

export default async function ChhattisgarPage() {
  const data = await getAllDestinations();
  const destinations = data.length ? data : DEMO_DESTINATIONS;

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
        <section className="relative overflow-hidden bg-sal pt-16 pb-12">
          <SalMotif className="pointer-events-none absolute -right-10 bottom-0 h-72 w-56 text-paper/[0.05]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={[{ label: "Destinations" }]} />
            <Eyebrow className="mt-6 mb-2">Field-mapped &amp; verified</Eyebrow>
            <h1 className="text-4xl sm:text-5xl font-serif font-semibold text-paper mb-3">
              Explore Chhattisgarh
            </h1>
            <p className="text-paper/70 text-lg max-w-2xl">
              From ancient tribal heartlands to pristine waterfalls, discover the diverse landscapes and cultures of Chhattisgarh.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {destinations.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-charcoal/50">Destinations coming soon. Check back after setting up Supabase.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {destinations.map((dest, i) => (
                  <Reveal key={dest.id} delay={Math.min(i * 60, 300)}>
                    <Link href={`/chhattisgarh/${dest.slug}`} className="group block">
                      <div className="border border-ink/10 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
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
                              <span className="bg-brass text-ink text-xs font-mono font-medium px-3 py-1 rounded-sm">Featured</span>
                            </div>
                          )}
                        </div>
                        <div className="p-4">
                          <div className="flex items-center gap-1 text-charcoal/50 text-xs font-mono uppercase tracking-wide mb-1">
                            <MapPin size={12} />
                            {dest.district}
                          </div>
                          <h2 className="font-serif text-lg font-semibold text-sal mb-1">{dest.name}</h2>
                          {dest.tagline && <p className="text-charcoal/60 text-sm line-clamp-2">{dest.tagline}</p>}
                          <span className="mt-2 inline-flex items-center gap-1 text-rust text-xs font-medium">
                            Explore <ArrowRight size={12} />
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
    </>
  );
}
