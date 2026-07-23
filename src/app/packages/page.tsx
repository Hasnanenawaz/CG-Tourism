import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, Star, ArrowRight } from "lucide-react";
import { getAllPackages } from "@/lib/queries/packages";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { formatPrice } from "@/lib/utils";
import { SITE_URL } from "@/lib/constants";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { SalMotif } from "@/components/ui/sal-motif";
import { DEMO_PACKAGES } from "@/data/demo-content";

export const revalidate = 43200;

export const metadata: Metadata = {
  title: "Chhattisgarh Tour Packages - Family, Adventure, Wildlife & More",
  description: "Choose from 8+ curated tour packages for Chhattisgarh. Family packages, wildlife safaris, pilgrimage tours, and adventure trips from INR 4,999.",
  alternates: { canonical: `${SITE_URL}/packages` },
};

export default async function PackagesPage() {
  const data = await getAllPackages();
  const packages = data.length ? data : DEMO_PACKAGES;

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Chhattisgarh Tour Packages", url: `${SITE_URL}/packages` }} />
      <div className="min-h-screen pt-20">
        <section className="relative overflow-hidden bg-sal pt-16 pb-12">
          <SalMotif className="pointer-events-none absolute -right-10 bottom-0 h-72 w-56 text-paper/[0.05]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={[{ label: "Packages" }]} />
            <Eyebrow className="mt-6 mb-2">Curated journeys</Eyebrow>
            <h1 className="text-4xl sm:text-5xl font-serif font-semibold text-paper mb-3">Tour Packages</h1>
            <p className="text-paper/70 text-lg max-w-2xl">
              Handcrafted itineraries for every type of traveler. Choose your experience and let us handle the details.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {packages.length === 0 ? (
              <div className="text-center py-20 text-charcoal/50">Packages coming soon after Supabase setup.</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {packages.map((pkg, i) => (
                  <Reveal key={pkg.id} delay={Math.min(i * 60, 300)}>
                    <div className="group border border-ink/10 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                      <div className="relative h-56 overflow-hidden">
                        <Image src={pkg.hero_image ?? "/images/placeholder.jpg"} alt={pkg.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                        <div className="absolute top-4 left-4">
                          <span className="bg-rust text-paper text-xs font-mono font-medium px-3 py-1 rounded-sm capitalize">{pkg.category}</span>
                        </div>
                      </div>
                      <div className="p-5">
                        <h2 className="font-serif text-lg font-semibold text-sal mb-2 line-clamp-2">{pkg.name}</h2>
                        <div className="flex items-center gap-4 text-xs font-mono text-charcoal/50 mb-3">
                          <span className="flex items-center gap-1"><Clock size={14} /> {pkg.duration_days}D/{(pkg.duration_nights ?? pkg.duration_days - 1)}N</span>
                          {pkg.rating > 0 && <span className="flex items-center gap-1"><Star size={14} className="fill-brass text-brass" /> {pkg.rating}</span>}
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-ink/10">
                          <div>
                            <div className="text-xl font-mono font-semibold text-sal">{formatPrice(pkg.price)}</div>
                            <span className="text-xs text-charcoal/40">per person</span>
                          </div>
                          <Link href={`/packages/${pkg.slug}`} className="bg-ink text-paper text-sm font-medium px-4 py-2 rounded-sm hover:bg-sal transition-colors flex items-center gap-1">
                            View <ArrowRight size={14} />
                          </Link>
                        </div>
                      </div>
                    </div>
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
