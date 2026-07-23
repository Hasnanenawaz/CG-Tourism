import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, Plane, Train, Car, Star, ChevronDown } from "lucide-react";
import { getDestinationBySlug, getNearbyDestinations } from "@/lib/queries/destinations";
import { createStaticClient } from "@/lib/supabase/static";
import { getHotelsByDestination } from "@/lib/queries/hotels";
import { getReviewsForItem } from "@/lib/queries/reviews";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { destinationJsonLd, faqJsonLd, generateDestinationMetadata } from "@/lib/seo";
import { formatPrice } from "@/lib/utils";
import { SITE_URL } from "@/lib/constants";
import { Reveal } from "@/components/ui/reveal";
import { SalMotif } from "@/components/ui/sal-motif";
import { DEMO_DESTINATIONS } from "@/data/demo-content";

export const revalidate = 86400;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const supabase = createStaticClient();
    const { data } = await supabase.from("destinations").select("slug").eq("is_published", true);
    return (data ?? []).map((d) => ({ slug: d.slug }));
  } catch { return []; }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const destination = (await getDestinationBySlug(slug)) ?? DEMO_DESTINATIONS.find((d) => d.slug === slug) ?? null;
  if (!destination) return {};
  return generateDestinationMetadata(destination);
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const destination = (await getDestinationBySlug(slug)) ?? DEMO_DESTINATIONS.find((d) => d.slug === slug) ?? null;

  if (!destination) notFound();

  const [hotels, reviews, nearbyDests] = await Promise.all([
    getHotelsByDestination(destination.id),
    getReviewsForItem("destination", destination.id),
    getNearbyDestinations(destination.district, destination.id),
  ]);

  const jsonLdData = destinationJsonLd(destination);
  const faqData = destination.faqs ? faqJsonLd(destination.faqs) : null;

  return (
    <>
      <JsonLd data={jsonLdData} />
      {faqData && <JsonLd data={faqData} />}

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end pt-20">
        <div className="absolute inset-0">
          <Image
            src={destination.hero_image ?? "/images/placeholder.jpg"}
            alt={destination.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/20" />
        </div>
        <SalMotif className="pointer-events-none absolute right-4 bottom-0 h-[70%] w-auto text-paper/[0.06] hidden lg:block" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <Breadcrumbs
            items={[
              { label: "Destinations", href: "/chhattisgarh" },
              { label: destination.name },
            ]}
          />
          <div className="mt-6">
            <div className="flex items-center gap-2 text-brass-light text-xs font-mono uppercase tracking-[0.15em] mb-2">
              <MapPin size={14} />
              {destination.district}, Chhattisgarh
            </div>
            <h1 className="text-4xl sm:text-6xl font-serif font-semibold text-paper mb-3">{destination.name}</h1>
            {destination.tagline && (
              <p className="text-rust-light text-xl italic">{destination.tagline}</p>
            )}
          </div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <section className="bg-sal py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6 text-sm text-paper/80 font-mono">
            {destination.best_time_to_visit && (
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-brass" />
                <span><strong className="text-paper font-medium">Best Time:</strong> {destination.best_time_to_visit}</span>
              </div>
            )}
            {destination.distance_from_raipur && (
              <div className="flex items-center gap-2">
                <Car size={14} className="text-brass" />
                <span><strong className="text-paper font-medium">From Raipur:</strong> {destination.distance_from_raipur}</span>
              </div>
            )}
            {destination.nearest_airport && (
              <div className="flex items-center gap-2">
                <Plane size={14} className="text-brass" />
                <span><strong className="text-paper font-medium">Airport:</strong> {destination.nearest_airport}</span>
              </div>
            )}
            {destination.nearest_railway && (
              <div className="flex items-center gap-2">
                <Train size={14} className="text-brass" />
                <span><strong className="text-paper font-medium">Railway:</strong> {destination.nearest_railway}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-12">
            {/* Overview */}
            {destination.overview && (
              <section>
                <h2 className="text-2xl font-serif font-semibold text-sal mb-4">Overview</h2>
                <p className="text-charcoal/70 leading-relaxed">{destination.overview}</p>
              </section>
            )}

            {/* Description */}
            <section>
              <h2 className="text-2xl font-serif font-semibold text-sal mb-4">About {destination.name}</h2>
              <p className="text-charcoal/70 leading-relaxed">{destination.description}</p>
            </section>

            {/* History */}
            {destination.history && (
              <section>
                <h2 className="text-2xl font-serif font-semibold text-sal mb-4">History</h2>
                <p className="text-charcoal/70 leading-relaxed">{destination.history}</p>
              </section>
            )}

            {/* Top Attractions */}
            {destination.top_attractions && destination.top_attractions.length > 0 && (
              <section>
                <h2 className="text-2xl font-serif font-semibold text-sal mb-6">Top Attractions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {destination.top_attractions.map((attr, i) => (
                    <Reveal key={i} delay={Math.min(i * 60, 240)}>
                      <div className="bg-paper border border-ink/10 p-4 h-full">
                        {attr.image && (
                          <div className="relative h-40 overflow-hidden mb-3 border border-ink/10">
                            <Image src={attr.image} alt={attr.name} fill className="object-cover" sizes="(max-width: 640px) 100vw, 50vw" />
                          </div>
                        )}
                        <h3 className="font-semibold text-sal mb-1">{attr.name}</h3>
                        <p className="text-charcoal/60 text-sm leading-relaxed">{attr.description}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </section>
            )}

            {/* Things To Do */}
            {destination.things_to_do && destination.things_to_do.length > 0 && (
              <section>
                <h2 className="text-2xl font-serif font-semibold text-sal mb-6">Things to Do</h2>
                <div className="space-y-3">
                  {destination.things_to_do.map((item, i) => (
                    <div key={i} className="flex gap-3 p-4 bg-white border border-ink/10">
                      <div className="w-8 h-8 bg-sal/10 rounded-full flex items-center justify-center shrink-0 text-sm font-mono font-semibold text-sal">{i + 1}</div>
                      <div>
                        <h3 className="font-semibold text-sal mb-1">{item.activity}</h3>
                        <p className="text-charcoal/60 text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* How to Reach */}
            {destination.how_to_reach && (
              <section>
                <h2 className="text-2xl font-serif font-semibold text-sal mb-6">How to Reach</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {destination.how_to_reach.by_air && (
                    <div className="bg-paper border border-ink/10 p-4">
                      <div className="flex items-center gap-2 text-sal font-semibold mb-2">
                        <Plane size={16} /> By Air
                      </div>
                      <p className="text-charcoal/70 text-sm">{destination.how_to_reach.by_air}</p>
                    </div>
                  )}
                  {destination.how_to_reach.by_rail && (
                    <div className="bg-paper border border-ink/10 p-4">
                      <div className="flex items-center gap-2 text-sal font-semibold mb-2">
                        <Train size={16} /> By Rail
                      </div>
                      <p className="text-charcoal/70 text-sm">{destination.how_to_reach.by_rail}</p>
                    </div>
                  )}
                  {destination.how_to_reach.by_road && (
                    <div className="bg-paper border border-ink/10 p-4">
                      <div className="flex items-center gap-2 text-sal font-semibold mb-2">
                        <Car size={16} /> By Road
                      </div>
                      <p className="text-charcoal/70 text-sm">{destination.how_to_reach.by_road}</p>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Travel Tips */}
            {destination.travel_tips && destination.travel_tips.length > 0 && (
              <section>
                <h2 className="text-2xl font-serif font-semibold text-sal mb-4">Travel Tips</h2>
                <ul className="space-y-2">
                  {destination.travel_tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-charcoal/70 text-sm">
                      <span className="text-rust mt-1 font-semibold">-</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* FAQs */}
            {destination.faqs && destination.faqs.length > 0 && (
              <section>
                <h2 className="text-2xl font-serif font-semibold text-sal mb-6">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {destination.faqs.map((faq, i) => (
                    <details key={i} className="border border-ink/10 overflow-hidden group">
                      <summary className="flex items-center justify-between p-4 cursor-pointer text-sal font-medium list-none">
                        {faq.question}
                        <ChevronDown size={16} className="text-charcoal/40 group-open:rotate-180 transition-transform" />
                      </summary>
                      <div className="px-4 pb-4 text-charcoal/70 text-sm leading-relaxed">{faq.answer}</div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Reviews */}
            {reviews.length > 0 && (
              <section>
                <h2 className="text-2xl font-serif font-semibold text-sal mb-6">Traveler Reviews</h2>
                <div className="space-y-4">
                  {reviews.slice(0, 5).map((review) => (
                    <div key={review.id} className="bg-white border border-ink/10 p-5">
                      <div className="flex items-center gap-1 mb-2">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} size={14} className="fill-brass text-brass" />
                        ))}
                      </div>
                      {review.title && <h4 className="font-semibold text-sal mb-1">{review.title}</h4>}
                      {review.content && <p className="text-charcoal/70 text-sm">{review.content}</p>}
                      <div className="mt-3 text-xs text-charcoal/40 font-mono">{review.user_name}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Nearby Hotels */}
            {hotels.length > 0 && (
              <div className="bg-paper border border-ink/10 p-5">
                <h3 className="font-serif text-lg font-semibold text-sal mb-4">Where to Stay</h3>
                <div className="space-y-3">
                  {hotels.map((hotel) => (
                    <Link key={hotel.id} href={`/hotels/${hotel.slug}`} className="flex items-start gap-3 group">
                      <div className="relative w-16 h-16 overflow-hidden shrink-0 border border-ink/10">
                        <Image src={hotel.hero_image ?? "/images/placeholder.jpg"} alt={hotel.name} fill className="object-cover" sizes="64px" />
                      </div>
                      <div>
                        <h4 className="font-medium text-sal text-sm group-hover:text-rust transition-colors">{hotel.name}</h4>
                        <div className="flex items-center gap-1 mt-0.5">
                          {Array.from({ length: hotel.star_rating ?? 0 }).map((_, i) => (
                            <Star key={i} size={10} className="fill-brass text-brass" />
                          ))}
                        </div>
                        {hotel.starting_price && (
                          <p className="text-xs text-charcoal/50 mt-1 font-mono">From {formatPrice(hotel.starting_price)}/night</p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Nearby Destinations */}
            {nearbyDests.length > 0 && (
              <div className="bg-white border border-ink/10 p-5">
                <h3 className="font-serif text-lg font-semibold text-sal mb-4">Nearby Destinations</h3>
                <div className="space-y-3">
                  {nearbyDests.map((d) => (
                    <Link key={d.id} href={`/chhattisgarh/${d.slug}`} className="flex items-center gap-3 group">
                      <div className="relative w-14 h-14 overflow-hidden shrink-0 border border-ink/10">
                        <Image src={d.hero_image ?? "/images/placeholder.jpg"} alt={d.name} fill className="object-cover" sizes="56px" />
                      </div>
                      <div>
                        <h4 className="font-medium text-sal text-sm group-hover:text-rust transition-colors">{d.name}</h4>
                        <p className="text-xs text-charcoal/40">{d.district}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Book Now CTA */}
            <div className="bg-sal p-5 text-center">
              <h3 className="font-serif text-lg font-semibold text-paper mb-2">Ready to Explore?</h3>
              <p className="text-paper/70 text-sm mb-4">Book a curated package for {destination.name}</p>
              <Link
                href={`/packages?destination=${destination.slug}`}
                className="block w-full bg-rust text-paper py-2.5 rounded-sm text-sm font-medium hover:bg-rust-dark transition-colors"
              >
                View Packages
              </Link>
              <Link
                href="/ai-planner"
                className="block w-full mt-2 bg-paper/10 text-paper py-2.5 rounded-sm text-sm font-medium hover:bg-paper/20 transition-colors"
              >
                Plan with AI
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      {destination.gallery && destination.gallery.length > 0 && (
        <section className="py-12 bg-paper-dim">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-serif font-semibold text-sal mb-6">Photo Gallery</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {destination.gallery.map((img, i) => (
                <Reveal key={i} delay={Math.min(i * 50, 300)}>
                  <div className="relative aspect-square overflow-hidden border border-ink/10">
                    <Image src={img} alt={`${destination.name} photo ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-300" sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
