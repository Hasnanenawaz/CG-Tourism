import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, User, ArrowRight } from "lucide-react";
import { getAllBlogs, getAllCategories } from "@/lib/queries/blogs";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { formatDate } from "@/lib/utils";
import { SITE_URL } from "@/lib/constants";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Chhattisgarh Travel Blog - Tips, Guides & Stories",
  description: "Read travel guides, hidden gem discoveries, festival guides, and insider tips for exploring Chhattisgarh.",
  alternates: { canonical: `${SITE_URL}/blog` },
};

export default async function BlogPage() {
  const [blogs, categories] = await Promise.all([getAllBlogs(), getAllCategories()]);

  const featured = blogs[0];
  const rest = blogs.slice(1);

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-[#1a3d2b] pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Blog" }]} />
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mt-6 mb-3">Travel Stories</h1>
          <p className="text-white/70 text-lg max-w-2xl">Guides, tips, and tales from the heart of Chhattisgarh.</p>
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {categories.map((cat) => (
                <Link key={cat.slug} href={`/blog/category/${cat.slug}`} className="bg-white/10 hover:bg-white/20 text-white text-sm px-4 py-1.5 rounded-full transition-colors">
                  {cat.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {blogs.length === 0 ? (
            <div className="text-center py-20 text-gray-400">Blog posts coming soon after Supabase setup.</div>
          ) : (
            <>
              {featured && (
                <Link href={`/blog/${featured.slug}`} className="group block mb-12">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-[#faf8f3] rounded-3xl overflow-hidden">
                    <div className="relative h-64 lg:h-96">
                      <Image src={featured.hero_image ?? "/images/placeholder.jpg"} alt={featured.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 50vw" />
                    </div>
                    <div className="p-8 flex flex-col justify-center">
                      {featured.category && (
                        <span className="text-[#d4a017] text-sm font-medium uppercase tracking-widest mb-3">{featured.category.name}</span>
                      )}
                      <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1a3d2b] mb-3 group-hover:text-[#2d6a47] transition-colors">{featured.title}</h2>
                      <p className="text-gray-500 mb-4 line-clamp-3">{featured.excerpt}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1"><User size={14} /> {featured.author_name}</span>
                        {featured.reading_time && <span className="flex items-center gap-1"><Clock size={14} /> {featured.reading_time} min</span>}
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-[#1a3d2b] font-medium text-sm">
                        Read Article <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.map((blog) => (
                  <Link key={blog.id} href={`/blog/${blog.slug}`} className="group">
                    <div className="relative h-52 rounded-2xl overflow-hidden mb-4">
                      <Image src={blog.hero_image ?? "/images/placeholder.jpg"} alt={blog.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                      {blog.category && (
                        <div className="absolute top-3 left-3">
                          <span className="bg-white/90 text-[#1a3d2b] text-xs font-medium px-3 py-1 rounded-full">{blog.category.name}</span>
                        </div>
                      )}
                    </div>
                    <h2 className="font-serif text-lg font-bold text-[#1a3d2b] mb-2 group-hover:text-[#d4a017] transition-colors line-clamp-2">{blog.title}</h2>
                    <p className="text-gray-500 text-sm line-clamp-2 mb-3">{blog.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <span>{blog.author_name}</span>
                      {blog.reading_time && <span>{blog.reading_time} min read</span>}
                      {blog.published_at && <span>{formatDate(blog.published_at)}</span>}
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
