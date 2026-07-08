import Image from "next/image";
import Link from "next/link";
import { searchAll } from "@/lib/queries/search";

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
    <div className="min-h-screen pt-20 bg-[#faf8f3]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-3xl font-serif font-bold text-[#1a3d2b] mb-6">
          {q ? `Search results for "${q}"` : "Search"}
        </h1>

        {!q ? (
          <p className="text-gray-500">Enter a search term to find destinations, packages, hotels, and articles.</p>
        ) : results.length === 0 ? (
          <p className="text-gray-500">No results found for &ldquo;{q}&rdquo;. Try a different search term.</p>
        ) : (
          <div className="space-y-4">
            <p className="text-gray-400 text-sm">{results.length} results found</p>
            {results.map((result) => (
              <Link
                key={`${result.type}-${result.id}`}
                href={typeHref(result.type, result.slug)}
                className="flex items-center gap-4 bg-white rounded-2xl p-4 border border-gray-100 hover:shadow-md transition-shadow group"
              >
                <div className="relative w-20 h-16 rounded-xl overflow-hidden shrink-0">
                  <Image src={result.image ?? "/images/placeholder.jpg"} alt={result.title} fill className="object-cover" sizes="80px" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs text-[#d4a017] font-medium uppercase tracking-wide">{typeLabel[result.type]}</span>
                  <h2 className="font-serif font-bold text-[#1a3d2b] group-hover:text-[#2d6a47] transition-colors truncate">{result.title}</h2>
                  {result.excerpt && <p className="text-gray-500 text-sm line-clamp-1">{result.excerpt}</p>}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
