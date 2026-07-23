import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, Phone, Mail, Globe, Check } from "lucide-react";
import { getHotelBySlug } from "@/lib/queries/hotels";
import { createStaticClient } from "@/lib/supabase/static";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { formatPrice } from "@/lib/utils";
import { SITE_URL } from "@/lib/constants";
import { Reveal } from "@/components/ui/reveal";
import { DEMO_HOTELS } from "@/data/demo-content";

interface Props { params: Promise<{ slug: string }>; }

export async function generateStaticParams() {
  try {
    const supabase = createStaticClient();
    const { data } = await supabase.from("hotels").select("slug").eq("is_published", true);
    return (data ?? []).map((h) => ({ slug: h.slug }));
  } catch { return []; }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const hotel = (await getHotelBySlug(slug)) ?? DEMO_HOTELS.find((h) => h.slug === slug) ?? null;
  if (!hotel) return {};
  return {
    title: hotel.meta_title ?? `${hotel.name} - Chhattisgarh Hotels`,
    description: hotel.meta_description ?? hotel.description.slice(0, 160),
    alternates: { canonical: `${SITE_URL}/hotels/${hotel.slug}` },
  };
}

export default async function HotelDetailPage({ params }: Props) {
  const { slug } = await params;
  const hotel = (await getHotelBySlug(slug)) ?? DEMO_HOTELS.find((h) => h.slug === slug) ?? null;
  if (!hotel) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: hotel.name,
    description: hotel.description,
    image: hotel.hero_image,
    address: hotel.address,
    starRating: hotel.star_rating ? { "@type": "Rating", ratingValue: hotel.star_rating } : undefined,
    priceRange: hotel.price_range,
    telephone: hotel.phone,
    email: hotel.email,
    url: hotel.website,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="min-h-screen pt-20">
        <section className="relative h-72 sm:h-96">
          <Image src={hotel.hero_image ?? "/images/placeholder.jpg"} alt={hotel.name} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 pb-8">
            <Breadcrumbs items={[{ label: "Hotels", href: "/hotels" }, { label: hotel.name }]} />
            <div className="flex items-center gap-1 mt-4 mb-2">
              {Array.from({ length: hotel.star_rating ?? 0 }).map((_, i) => (
                <Star key={i} size={16} className="fill-brass text-brass" />
              ))}
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-semibold text-paper">{hotel.name}</h1>
            {hotel.address && (
              <div className="flex items-center gap-2 mt-2 text-paper/70 text-sm">
                <MapPin size={14} /> {hotel.address}
              </div>
            )}
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              <section>
                <h2 className="text-2xl font-serif font-semibold text-sal mb-4">About This Hotel</h2>
                <p className="text-charcoal/70 leading-relaxed">{hotel.description}</p>
              </section>

              {hotel.amenities && hotel.amenities.length > 0 && (
                <section>
                  <h2 className="text-2xl font-serif font-semibold text-sal mb-4">Amenities</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {hotel.amenities.map((amenity, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-charcoal/70">
                        <Check size={14} className="text-sal shrink-0" /> {amenity}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {hotel.room_types && hotel.room_types.length > 0 && (
                <section>
                  <h2 className="text-2xl font-serif font-semibold text-sal mb-4">Room Types</h2>
                  <div className="space-y-3">
                    {hotel.room_types.map((room, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-paper border border-ink/10">
                        <div>
                          <h3 className="font-semibold text-sal">{room.type}</h3>
                          <p className="text-sm text-charcoal/60">{room.description}</p>
                        </div>
                        <div className="text-right shrink-0 ml-4">
                          <div className="font-mono font-semibold text-sal">{formatPrice(room.price)}</div>
                          <div className="text-xs text-charcoal/40">per night</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {hotel.gallery && hotel.gallery.length > 0 && (
                <section>
                  <h2 className="text-2xl font-serif font-semibold text-sal mb-4">Photo Gallery</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {hotel.gallery.map((img, i) => (
                      <Reveal key={i} delay={Math.min(i * 50, 300)}>
                        <div className="relative aspect-square overflow-hidden border border-ink/10">
                          <Image src={img} alt={`${hotel.name} photo ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-300" sizes="(max-width: 640px) 50vw, 33vw" />
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <div className="space-y-6">
              <Reveal>
                <div className="bg-paper border border-ink/10 p-6 sticky top-24">
                  {hotel.starting_price && (
                    <div className="text-center mb-6">
                      <div className="text-sm text-charcoal/40">Starting from</div>
                      <div className="text-4xl font-mono font-semibold text-sal">{formatPrice(hotel.starting_price)}</div>
                      <div className="text-sm text-charcoal/40">per night</div>
                    </div>
                  )}
                  {hotel.check_in && hotel.check_out && (
                    <div className="flex justify-between text-sm text-charcoal/70 mb-4 font-mono">
                      <span><strong>Check-in:</strong> {hotel.check_in}</span>
                      <span><strong>Check-out:</strong> {hotel.check_out}</span>
                    </div>
                  )}
                  {hotel.booking_url ? (
                    <a href={hotel.booking_url} target="_blank" rel="noopener noreferrer" className="block w-full bg-rust text-paper py-3 rounded-sm text-center font-medium hover:bg-rust-dark transition-colors mb-3">
                      Book Now
                    </a>
                  ) : (
                    <Link href="/contact" className="block w-full bg-rust text-paper py-3 rounded-sm text-center font-medium hover:bg-rust-dark transition-colors mb-3">
                      Enquire Now
                    </Link>
                  )}

                  <div className="mt-6 space-y-2 text-sm text-charcoal/70 border-t border-ink/10 pt-4">
                    {hotel.phone && <div className="flex items-center gap-2"><Phone size={14} className="text-brass" /> {hotel.phone}</div>}
                    {hotel.email && <div className="flex items-center gap-2"><Mail size={14} className="text-brass" /> {hotel.email}</div>}
                    {hotel.website && <a href={hotel.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sal transition-colors"><Globe size={14} className="text-brass" /> Visit Website</a>}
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
