import Image from "next/image";
import Link from "next/link";
import { searchAll } from "@/lib/queries/search";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const results = q ? await searchAll(q) : [];

  const typeLabel: Record<string, string> = {
    destination: "Destination",
    package: "Package",
    hotel: "Hotel",
    blog: "Article",
  };

  const typeHref = (type: string, slug: string) => {
    const map: Record<string, string> = {
      destination: `/chhattisgarh/${slug}`,
      package: `/packages/${slug}`,
      hotel: `/hotels/${slug}`,
      blog: `/blog/${slug}`,
    };
    return map[type] ?? `/`;
  };

  return (
    <div className="min-h-screen pt-20 bg-paper">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-3xl font-serif font-semibold text-sal mb-6">
          {q ? `Search results for "${q}"` : "Search"}
        </h1>

        {!q ? (
          <p className="text-charcoal/60">Enter a search term to find destinations, packages, hotels, and articles.</p>
        ) : results.length === 0 ? (
          <p className="text-charcoal/60">No results found for &ldquo;{q}&rdquo;. Try a different search term.</p>
        ) : (
          <div className="space-y-4">
            <p className="text-charcoal/40 text-sm font-mono">{results.length} results found</p>
            {results.map((result, index) => (
              <Reveal key={`${result.type}-${result.id}`} delay={Math.min(index * 60, 320)}>
              <Link
                href={typeHref(result.type, result.slug)}
                className="flex items-center gap-4 bg-white p-4 border border-ink/10 hover:shadow-md transition-shadow group"
              >
                <div className="relative w-20 h-16 overflow-hidden shrink-0 border border-ink/10">
                  <Image src={result.image ?? "/images/placeholder.jpg"} alt={result.title} fill className="object-cover" sizes="80px" />
                </div>
                <div className="flex-1 min-w-0">
                  <Eyebrow tone="light">{typeLabel[result.type]}</Eyebrow>
                  <h2 className="font-serif font-semibold text-sal group-hover:text-sal-light transition-colors truncate">{result.title}</h2>
                  {result.excerpt && <p className="text-charcoal/60 text-sm line-clamp-1">{result.excerpt}</p>}
                </div>
              </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
