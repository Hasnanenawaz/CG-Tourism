import { notFound } from "next/navigation";
import Image from "next/image";
import { Calendar, MapPin } from "lucide-react";
import { getEventBySlug } from "@/lib/queries/events";
import { createStaticClient } from "@/lib/supabase/static";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { formatDate } from "@/lib/utils";
import { DEMO_EVENTS } from "@/data/demo-content";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const supabase = createStaticClient();
    const { data } = await supabase.from("events").select("slug").eq("is_published", true);
    return (data ?? []).map((e) => ({ slug: e.slug }));
  } catch { return []; }
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = (await getEventBySlug(slug)) ?? DEMO_EVENTS.find((e) => e.slug === slug) ?? null;
  if (!event) notFound();

  return (
    <div className="min-h-screen pt-20">
      <section className="relative h-72 sm:h-96">
        <Image src={event.hero_image ?? "/images/placeholder.jpg"} alt={event.name} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-5xl mx-auto px-4 pb-8">
          <Breadcrumbs items={[{ label: "Events", href: "/events" }, { label: event.name }]} />
          <h1 className="text-3xl sm:text-5xl font-serif font-semibold text-paper mt-4">{event.name}</h1>
          <div className="flex items-center gap-4 mt-2 text-paper/70 text-sm font-mono">
            {event.start_date && (
              <span className="flex items-center gap-1"><Calendar size={14} />{formatDate(event.start_date)}</span>
            )}
            {event.venue && (
              <span className="flex items-center gap-1"><MapPin size={14} />{event.venue}</span>
            )}
          </div>
        </div>
      </section>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <p className="text-charcoal/80 leading-relaxed text-lg">{event.description}</p>
        {event.highlights && event.highlights.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-serif font-semibold text-sal mb-4">Highlights</h2>
            <ul className="space-y-2">
              {event.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2 text-charcoal/70">
                  <span className="text-brass mt-1">-</span> {h}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
