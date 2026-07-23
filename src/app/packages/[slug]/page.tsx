import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, Users, Star, Check, X, ChevronDown } from "lucide-react";
import { getPackageBySlug } from "@/lib/queries/packages";
import { createStaticClient } from "@/lib/supabase/static";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { generatePackageMetadata } from "@/lib/seo";
import { formatPrice } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { DEMO_PACKAGES } from "@/data/demo-content";

export const revalidate = 43200;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const supabase = createStaticClient();
    const { data } = await supabase.from("packages").select("slug").eq("is_published", true);
    return (data ?? []).map((p) => ({ slug: p.slug }));
  } catch { return []; }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pkg = (await getPackageBySlug(slug)) ?? DEMO_PACKAGES.find((p) => p.slug === slug) ?? null;
  if (!pkg) return {};
  return generatePackageMetadata(pkg);
}

export default async function PackageDetailPage({ params }: Props) {
  const { slug } = await params;
  const pkg = (await getPackageBySlug(slug)) ?? DEMO_PACKAGES.find((p) => p.slug === slug) ?? null;
  if (!pkg) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pkg.name,
    description: pkg.description,
    image: pkg.hero_image,
    offers: {
      "@type": "Offer",
      price: pkg.price,
      priceCurrency: "INR",
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="min-h-screen pt-20">
        {/* Hero */}
        <section className="relative h-96 sm:h-[500px]">
          <Image src={pkg.hero_image ?? "/images/placeholder.jpg"} alt={pkg.name} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <Breadcrumbs items={[{ label: "Packages", href: "/packages" }, { label: pkg.name }]} />
            <h1 className="text-3xl sm:text-5xl font-serif font-semibold text-paper mt-4">{pkg.name}</h1>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-paper/80 text-sm font-mono">
              <span className="capitalize bg-rust text-paper px-3 py-1 rounded-sm text-xs">{pkg.category}</span>
              <span className="flex items-center gap-1"><Clock size={14} /> {pkg.duration_days} Days / {pkg.duration_nights ?? pkg.duration_days - 1} Nights</span>
              {pkg.rating > 0 && <span className="flex items-center gap-1"><Star size={14} className="fill-brass text-brass" /> {pkg.rating} ({pkg.review_count} reviews)</span>}
              {pkg.max_group_size && <span className="flex items-center gap-1"><Users size={14} /> Max {pkg.max_group_size} people</span>}
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">
              {/* Description */}
              <section>
                <h2 className="text-2xl font-serif font-semibold text-sal mb-4">About This Package</h2>
                <p className="text-charcoal/70 leading-relaxed">{pkg.description}</p>
              </section>

              {/* Highlights */}
              {pkg.highlights && pkg.highlights.length > 0 && (
                <section>
                  <h2 className="text-2xl font-serif font-semibold text-sal mb-4">Highlights</h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {pkg.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-charcoal/70 text-sm">
                        <Check size={16} className="text-sal mt-0.5 shrink-0" /> {h}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Itinerary */}
              {pkg.itinerary && pkg.itinerary.length > 0 && (
                <section>
                  <h2 className="text-2xl font-serif font-semibold text-sal mb-6">Day-by-Day Itinerary</h2>
                  <div className="space-y-4">
                    {pkg.itinerary.map((day) => (
                      <details key={day.day} className="border border-ink/10 overflow-hidden group" open={day.day === 1}>
                        <summary className="flex items-center gap-3 p-4 cursor-pointer list-none">
                          <span className="w-8 h-8 bg-sal text-paper rounded-full flex items-center justify-center text-sm font-mono font-semibold shrink-0">
                            {day.day}
                          </span>
                          <span className="font-semibold text-sal flex-1">{day.title}</span>
                          <ChevronDown size={16} className="text-charcoal/40 group-open:rotate-180 transition-transform shrink-0" />
                        </summary>
                        <div className="px-4 pb-4 ml-11">
                          <p className="text-charcoal/70 text-sm mb-3">{day.description}</p>
                          {day.meals && <p className="text-xs text-charcoal/40 font-mono"><strong>Meals:</strong> {day.meals}</p>}
                          {day.activities && day.activities.length > 0 && (
                            <ul className="mt-2 space-y-1">
                              {day.activities.map((act, i) => (
                                <li key={i} className="text-sm text-charcoal/70 flex items-start gap-1">
                                  <span className="text-rust">-</span> {act}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </details>
                    ))}
                  </div>
                </section>
              )}

              {/* Inclusions/Exclusions */}
              <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {pkg.inclusions && pkg.inclusions.length > 0 && (
                  <div>
                    <h2 className="text-xl font-serif font-semibold text-sal mb-4">What&apos;s Included</h2>
                    <ul className="space-y-2">
                      {pkg.inclusions.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-charcoal/70">
                          <Check size={14} className="text-sal mt-0.5 shrink-0" /> {inc}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {pkg.exclusions && pkg.exclusions.length > 0 && (
                  <div>
                    <h2 className="text-xl font-serif font-semibold text-sal mb-4">What&apos;s Not Included</h2>
                    <ul className="space-y-2">
                      {pkg.exclusions.map((exc, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-charcoal/70">
                          <X size={14} className="text-rust mt-0.5 shrink-0" /> {exc}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Reveal>
                <div className="bg-paper border border-ink/10 p-6 sticky top-24">
                  <div className="text-center mb-6">
                    {pkg.original_price && pkg.original_price > pkg.price && (
                      <div className="text-charcoal/40 text-sm font-mono line-through">{formatPrice(pkg.original_price)}</div>
                    )}
                    <div className="text-4xl font-mono font-semibold text-sal">{formatPrice(pkg.price)}</div>
                    <div className="text-charcoal/50 text-sm">per person</div>
                  </div>
                  <Link
                    href="/contact"
                    className="block w-full bg-rust text-paper py-3 rounded-sm text-center font-medium hover:bg-rust-dark transition-colors mb-3"
                  >
                    Book This Package
                  </Link>
                  <Link
                    href="/ai-planner"
                    className="block w-full bg-white border border-sal text-sal py-3 rounded-sm text-center font-medium hover:bg-paper transition-colors"
                  >
                    Customize with AI
                  </Link>
                  <div className="mt-6 space-y-2 text-sm text-charcoal/60 font-mono">
                    <div className="flex items-center gap-2"><Clock size={14} /> {pkg.duration_days} Days / {pkg.duration_nights ?? pkg.duration_days - 1} Nights</div>
                    {pkg.max_group_size && <div className="flex items-center gap-2"><Users size={14} /> Max group: {pkg.max_group_size} people</div>}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
