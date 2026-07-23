"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { MapPin, X } from "lucide-react";
import { type DistrictData } from "@/data/chhattisgarh-districts";
import { Eyebrow } from "@/components/ui/eyebrow";

const ChhattisgarhLeafletMap = dynamic(
  () => import("./chhattisgarh-leaflet-map").then((m) => m.ChhattisgarhLeafletMap),
  { ssr: false, loading: () => <div className="w-full h-full animate-pulse bg-ink/5" /> }
);

export function InteractiveMap() {
  const [activeDistrict, setActiveDistrict] = useState<DistrictData | null>(null);

  return (
    <section id="districts" className="py-20 bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <Eyebrow tone="light" className="mb-2">The state, district by district</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-sal">
            A map that
            <span className="block italic font-normal">clicks back.</span>
          </h2>
          <p className="text-charcoal/50 mt-4 max-w-md">
            Tap any district for its destinations, hotels, and journal stories. From the industrial belt of Korba to Bastar&apos;s sal forests — every corner has a page.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="relative isolate z-0 w-full lg:w-2/3 h-[520px] overflow-hidden border border-ink/10 shadow-sm">
            <ChhattisgarhLeafletMap
              activeDistrict={activeDistrict}
              onSelect={(d) => setActiveDistrict(activeDistrict?.code === d.code ? null : d)}
            />
          </div>

          <div className="w-full lg:w-1/3 lg:sticky lg:top-24">
            {activeDistrict ? (
              <div className="bg-white shadow-sm border border-ink/10 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-sal">{activeDistrict.name}</h3>
                    <p className="text-sm text-charcoal/40">Chhattisgarh</p>
                  </div>
                  <button onClick={() => setActiveDistrict(null)} className="text-charcoal/40 hover:text-charcoal/70">
                    <X size={18} />
                  </button>
                </div>

                {activeDistrict.destinations.length > 0 ? (
                  <div className="space-y-2">
                    <p className="text-sm text-charcoal/50 mb-3">Tourist Destinations:</p>
                    {activeDistrict.destinations.map((slug) => (
                      <Link
                        key={slug}
                        href={`/chhattisgarh/${slug}`}
                        className="flex items-center gap-2 p-3 bg-paper hover:bg-rust/10 transition-colors text-sm font-medium text-sal"
                      >
                        <MapPin size={14} className="text-rust" />
                        {slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-charcoal/40 text-sm">No featured destinations yet for this district.</p>
                )}
              </div>
            ) : (
              <div className="bg-white shadow-sm border border-ink/10 p-6 text-center">
                <MapPin size={40} className="text-sal/20 mx-auto mb-3" />
                <p className="text-charcoal/40 text-sm">Select a district to see its destinations</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
