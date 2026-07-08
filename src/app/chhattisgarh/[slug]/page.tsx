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
  const destination = await getDestinationBySlug(slug);
  if (!destination) return {};
  return generateDestinationMetadata(destination);
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const [destination] = await Promise.all([
    getDestinationBySlug(slug),
    Promise.resolve([]),
  ]);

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
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <Breadcrumbs
            items={[
              { label: "Destinations", href: "/chhattisgarh" },
              { label: destination.name },
            ]}
          />
          <div className="mt-6">
            <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
              <MapPin size={14} />
              {destination.district}, Chhattisgarh
            </div>
            <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white mb-3">{destination.name}</h1>
            {destination.tagline && (
              <p className="text-white/80 text-xl italic">{destination.tagline}</p>
            )}
          </div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <section className="bg-[#1a3d2b] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6 text-sm text-white/80">
            {destination.best_time_to_visit && (
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-[#d4a017]" />
                <span><strong className="text-white">Best Time:</strong> {destination.best_time_to_visit}</span>
              </div>
            )}
            {destination.distance_from_raipur && (
              <div className="flex items-center gap-2">
                <Car size={14} className="text-[#d4a017]" />
                <span><strong className="text-white">From Raipur:</strong> {destination.distance_from_raipur}</span>
              </div>
            )}
            {destination.nearest_airport && (
              <div className="flex items-center gap-2">
                <Plane size={14} className="text-[#d4a017]" />
                <span><strong className="text-white">Airport:</strong> {destination.nearest_airport}</span>
              </div>
            )}
            {destination.nearest_railway && (
              <div className="flex items-center gap-2">
                <Train size={14} className="text-[#d4a017]" />
                <span><strong className="text-white">Railway:</strong> {destination.nearest_railway}</span>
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
                <h2 className="text-2xl font-serif font-bold text-[#1a3d2b] mb-4">Overview</h2>
                <p className="text-gray-600 leading-relaxed">{destination.overview}</p>
              </section>
            )}

            {/* Description */}
            <section>
              <h2 className="text-2xl font-serif font-bold text-[#1a3d2b] mb-4">About {destination.name}</h2>
              <p className="text-gray-600 leading-relaxed">{destination.description}</p>
            </section>

            {/* History */}
            {destination.history && (
              <section>
                <h2 className="text-2xl font-serif font-bold text-[#1a3d2b] mb-4">History</h2>
                <p className="text-gray-600 leading-relaxed">{destination.history}</p>
              </section>
            )}

            {/* Top Attractions */}
            {destination.top_attractions && destination.top_attractions.length > 0 && (
              <section>
                <h2 className="text-2xl font-serif font-bold text-[#1a3d2b] mb-6">Top Attractions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {destination.top_attractions.map((attr, i) => (
                    <div key={i} className="bg-[#faf8f3] rounded-xl p-4">
                      {attr.image && (
                        <div className="relative h-40 rounded-lg overflow-hidden mb-3">
                          <Image src={attr.image} alt={attr.name} fill className="object-cover" sizes="(max-width: 640px) 100vw, 50vw" />
                        </div>
                      )}
                      <h3 className="font-semibold text-[#1a3d2b] mb-1">{attr.name}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{attr.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Things To Do */}
            {destination.things_to_do && destination.things_to_do.length > 0 && (
              <section>
                <h2 className="text-2xl font-serif font-bold text-[#1a3d2b] mb-6">Things to Do</h2>
                <div className="space-y-3">
                  {destination.things_to_do.map((item, i) => (
                    <div key={i} className="flex gap-3 p-4 bg-white border border-gray-100 rounded-xl">
                      <div className="w-8 h-8 bg-[#1a3d2b]/10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold text-[#1a3d2b]">{i + 1}</div>
                      <div>
                        <h3 className="font-semibold text-[#1a3d2b] mb-1">{item.activity}</h3>
                        <p className="text-gray-500 text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* How to Reach */}
            {destination.how_to_reach && (
              <section>
                <h2 className="text-2xl font-serif font-bold text-[#1a3d2b] mb-6">How to Reach</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {destination.how_to_reach.by_air && (
                    <div className="bg-[#faf8f3] rounded-xl p-4">
                      <div className="flex items-center gap-2 text-[#1a3d2b] font-semibold mb-2">
                        <Plane size={16} /> By Air
                      </div>
                      <p className="text-gray-600 text-sm">{destination.how_to_reach.by_air}</p>
                    </div>
                  )}
                  {destination.how_to_reach.by_rail && (
                    <div className="bg-[#faf8f3] rounded-xl p-4">
                      <div className="flex items-center gap-2 text-[#1a3d2b] font-semibold mb-2">
                        <Train size={16} /> By Rail
                      </div>
                      <p className="text-gray-600 text-sm">{destination.how_to_reach.by_rail}</p>
                    </div>
                  )}
                  {destination.how_to_reach.by_road && (
                    <div className="bg-[#faf8f3] rounded-xl p-4">
                      <div className="flex items-center gap-2 text-[#1a3d2b] font-semibold mb-2">
                        <Car size={16} /> By Road
                      </div>
                      <p className="text-gray-600 text-sm">{destination.how_to_reach.by_road}</p>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Travel Tips */}
            {destination.travel_tips && destination.travel_tips.length > 0 && (
              <section>
                <h2 className="text-2xl font-serif font-bold text-[#1a3d2b] mb-4">Travel Tips</h2>
                <ul className="space-y-2">
                  {destination.travel_tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                      <span className="text-[#d4a017] mt-1 font-bold">-</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* FAQs */}
            {destination.faqs && destination.faqs.length > 0 && (
              <section>
                <h2 className="text-2xl font-serif font-bold text-[#1a3d2b] mb-6">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {destination.faqs.map((faq, i) => (
                    <details key={i} className="border border-gray-100 rounded-xl overflow-hidden group">
                      <summary className="flex items-center justify-between p-4 cursor-pointer text-[#1a3d2b] font-medium list-none">
                        {faq.question}
                        <ChevronDown size={16} className="text-gray-400 group-open:rotate-180 transition-transform" />
                      </summary>
                      <div className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">{faq.answer}</div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Reviews */}
            {reviews.length > 0 && (
              <section>
                <h2 className="text-2xl font-serif font-bold text-[#1a3d2b] mb-6">Traveler Reviews</h2>
                <div className="space-y-4">
                  {reviews.slice(0, 5).map((review) => (
                    <div key={review.id} className="bg-white border border-gray-100 rounded-xl p-5">
                      <div className="flex items-center gap-1 mb-2">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} size={14} className="fill-[#d4a017] text-[#d4a017]" />
                        ))}
                      </div>
                      {review.title && <h4 className="font-semibold text-[#1a3d2b] mb-1">{review.title}</h4>}
                      {review.content && <p className="text-gray-600 text-sm">{review.content}</p>}
                      <div className="mt-3 text-xs text-gray-400">{review.user_name}</div>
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
              <div className="bg-[#faf8f3] rounded-2xl p-5">
                <h3 className="font-serif text-lg font-bold text-[#1a3d2b] mb-4">Where to Stay</h3>
                <div className="space-y-3">
                  {hotels.map((hotel) => (
                    <Link key={hotel.id} href={`/hotels/${hotel.slug}`} className="flex items-start gap-3 group">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                        <Image src={hotel.hero_image ?? "/images/placeholder.jpg"} alt={hotel.name} fill className="object-cover" sizes="64px" />
                      </div>
                      <div>
                        <h4 className="font-medium text-[#1a3d2b] text-sm group-hover:text-[#d4a017] transition-colors">{hotel.name}</h4>
                        <div className="flex items-center gap-1 mt-0.5">
                          {Array.from({ length: hotel.star_rating ?? 0 }).map((_, i) => (
                            <Star key={i} size={10} className="fill-[#d4a017] text-[#d4a017]" />
                          ))}
                        </div>
                        {hotel.starting_price && (
                          <p className="text-xs text-gray-500 mt-1">From {formatPrice(hotel.starting_price)}/night</p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Nearby Destinations */}
            {nearbyDests.length > 0 && (
              <div className="bg-white border border-gray-100 rounded-2xl p-5">
                <h3 className="font-serif text-lg font-bold text-[#1a3d2b] mb-4">Nearby Destinations</h3>
                <div className="space-y-3">
                  {nearbyDests.map((d) => (
                    <Link key={d.id} href={`/chhattisgarh/${d.slug}`} className="flex items-center gap-3 group">
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                        <Image src={d.hero_image ?? "/images/placeholder.jpg"} alt={d.name} fill className="object-cover" sizes="56px" />
                      </div>
                      <div>
                        <h4 className="font-medium text-[#1a3d2b] text-sm group-hover:text-[#d4a017] transition-colors">{d.name}</h4>
                        <p className="text-xs text-gray-400">{d.district}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Book Now CTA */}
            <div className="bg-[#1a3d2b] rounded-2xl p-5 text-center">
              <h3 className="font-serif text-lg font-bold text-white mb-2">Ready to Explore?</h3>
              <p className="text-white/70 text-sm mb-4">Book a curated package for {destination.name}</p>
              <Link
                href={`/packages?destination=${destination.slug}`}
                className="block w-full bg-[#d4a017] text-white py-2.5 rounded-xl text-sm font-medium hover:bg-[#b8891a] transition-colors"
              >
                View Packages
              </Link>
              <Link
                href="/ai-planner"
                className="block w-full mt-2 bg-white/10 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-white/20 transition-colors"
              >
                Plan with AI
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      {destination.gallery && destination.gallery.length > 0 && (
        <section className="py-12 bg-[#faf8f3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-serif font-bold text-[#1a3d2b] mb-6">Photo Gallery</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {destination.gallery.map((img, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                  <Image src={img} alt={`${destination.name} photo ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-300" sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
