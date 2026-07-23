import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Star, Users } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { Package } from "@/lib/types";

interface PopularPackagesProps {
  packages: Package[];
}

export function PopularPackages({ packages }: PopularPackagesProps) {
  if (!packages.length) return null;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex items-end justify-between mb-12">
          <div>
            <Eyebrow tone="light" className="mb-2">Curated journeys</Eyebrow>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-sal">
              Popular packages
            </h2>
          </div>
          <Link
            href="/packages"
            className="hidden sm:flex items-center gap-2 text-sm font-medium text-sal hover:text-rust transition-colors"
          >
            Browse all <ArrowRight size={16} />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.slice(0, 6).map((pkg, i) => (
            <Reveal key={pkg.id} delay={Math.min(i * 70, 350)}>
            <div className="group border border-ink/10 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={pkg.hero_image ?? "/images/placeholder.jpg"}
                  alt={pkg.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-rust text-paper text-xs font-mono font-medium px-3 py-1 rounded-sm capitalize">
                    {pkg.category}
                  </span>
                </div>
                {pkg.original_price && pkg.original_price > pkg.price && (
                  <div className="absolute top-4 right-4 bg-ink text-paper text-xs font-mono font-medium px-2 py-1 rounded-sm">
                    {Math.round(((pkg.original_price - pkg.price) / pkg.original_price) * 100)}% OFF
                  </div>
                )}
              </div>

              <div className="p-5">
                <h3 className="font-serif text-lg font-semibold text-sal mb-2 line-clamp-2">{pkg.name}</h3>

                <div className="flex items-center gap-4 text-xs font-mono text-charcoal/50 mb-3">
                  <span className="flex items-center gap-1"><Clock size={14} /> {pkg.duration_days}D/{pkg.duration_nights ?? pkg.duration_days - 1}N</span>
                  {pkg.rating > 0 && (
                    <span className="flex items-center gap-1"><Star size={14} className="fill-rust text-rust" /> {pkg.rating}</span>
                  )}
                  {pkg.max_group_size && (
                    <span className="flex items-center gap-1"><Users size={14} /> Up to {pkg.max_group_size}</span>
                  )}
                </div>

                {pkg.highlights && pkg.highlights.length > 0 && (
                  <ul className="text-xs text-charcoal/60 space-y-1 mb-4">
                    {pkg.highlights.slice(0, 2).map((h, i) => (
                      <li key={i} className="flex items-start gap-1">
                        <span className="text-rust mt-0.5">-</span> {h}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-ink/10">
                  <div>
                    {pkg.original_price && pkg.original_price > pkg.price && (
                      <span className="text-xs font-mono text-charcoal/40 line-through">{formatPrice(pkg.original_price)}</span>
                    )}
                    <div className="text-xl font-mono font-semibold text-sal">{formatPrice(pkg.price)}</div>
                    <span className="text-xs text-charcoal/40">per person</span>
                  </div>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="bg-ink text-paper text-sm font-medium px-4 py-2 rounded-sm hover:bg-sal transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 bg-ink text-paper px-8 py-3 rounded-sm font-medium hover:bg-sal transition-colors"
          >
            View All Packages <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
