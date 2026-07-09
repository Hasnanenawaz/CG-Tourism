import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Star, Users } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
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
            <p className="text-[#b9544d] text-sm font-accent font-medium tracking-widest uppercase mb-2">
              Curated Journeys
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1a3d2b]">
              Popular packages
            </h2>
          </div>
          <Link
            href="/packages"
            className="hidden sm:flex items-center gap-2 text-sm font-medium text-[#1a3d2b] hover:text-[#b9544d] transition-colors"
          >
            Browse all <ArrowRight size={16} />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.slice(0, 6).map((pkg, i) => (
            <Reveal key={pkg.id} delay={Math.min(i * 70, 350)}>
            <div className="group rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={pkg.hero_image ?? "/images/placeholder.jpg"}
                  alt={pkg.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#b9544d] text-white text-xs font-medium px-3 py-1 rounded-full capitalize">
                    {pkg.category}
                  </span>
                </div>
                {pkg.original_price && pkg.original_price > pkg.price && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                    {Math.round(((pkg.original_price - pkg.price) / pkg.original_price) * 100)}% OFF
                  </div>
                )}
              </div>

              <div className="p-5">
                <h3 className="font-serif text-lg font-bold text-[#1a3d2b] mb-2 line-clamp-2">{pkg.name}</h3>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1"><Clock size={14} /> {pkg.duration_days}D/{pkg.duration_nights ?? pkg.duration_days - 1}N</span>
                  {pkg.rating > 0 && (
                    <span className="flex items-center gap-1"><Star size={14} className="fill-[#b9544d] text-[#b9544d]" /> {pkg.rating}</span>
                  )}
                  {pkg.max_group_size && (
                    <span className="flex items-center gap-1"><Users size={14} /> Up to {pkg.max_group_size}</span>
                  )}
                </div>

                {pkg.highlights && pkg.highlights.length > 0 && (
                  <ul className="text-xs text-gray-500 space-y-1 mb-4">
                    {pkg.highlights.slice(0, 2).map((h, i) => (
                      <li key={i} className="flex items-start gap-1">
                        <span className="text-[#b9544d] mt-0.5">-</span> {h}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div>
                    {pkg.original_price && pkg.original_price > pkg.price && (
                      <span className="text-xs text-gray-400 line-through">{formatPrice(pkg.original_price)}</span>
                    )}
                    <div className="text-xl font-bold text-[#1a3d2b]">{formatPrice(pkg.price)}</div>
                    <span className="text-xs text-gray-400">per person</span>
                  </div>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="bg-[#1a3d2b] text-white text-sm font-medium px-4 py-2 rounded-xl hover:bg-[#2d6a47] transition-colors"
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
            className="inline-flex items-center gap-2 bg-[#1a3d2b] text-white px-8 py-3 rounded-xl font-medium hover:bg-[#2d6a47] transition-colors"
          >
            View All Packages <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
