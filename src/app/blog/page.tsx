import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, User, ArrowRight } from "lucide-react";
import { getAllBlogs, getAllCategories } from "@/lib/queries/blogs";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { formatDate } from "@/lib/utils";
import { SITE_URL } from "@/lib/constants";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { DEMO_BLOGS } from "@/data/demo-content";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Chhattisgarh Travel Blog - Tips, Guides & Stories",
  description: "Read travel guides, hidden gem discoveries, festival guides, and insider tips for exploring Chhattisgarh.",
  alternates: { canonical: `${SITE_URL}/blog` },
};

export default async function BlogPage() {
  const [blogData, categories] = await Promise.all([getAllBlogs(), getAllCategories()]);
  const blogs = blogData.length ? blogData : DEMO_BLOGS;

  const featured = blogs[0];
  const rest = blogs.slice(1);

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-sal pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Blog" }]} />
          <h1 className="text-4xl sm:text-5xl font-serif font-semibold text-paper mt-6 mb-3">Travel Stories</h1>
          <p className="text-paper/70 text-lg max-w-2xl">Guides, tips, and tales from the heart of Chhattisgarh.</p>
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {categories.map((cat) => (
                <Link key={cat.slug} href={`/blog/category/${cat.slug}`} className="bg-paper/10 hover:bg-paper/20 text-paper text-sm px-4 py-1.5 rounded-sm transition-colors">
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
            <div className="text-center py-20 text-charcoal/40">Blog posts coming soon after Supabase setup.</div>
          ) : (
            <>
              {featured && (
                <Reveal>
                <Link href={`/blog/${featured.slug}`} className="group block mb-12">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-paper border border-ink/10 overflow-hidden">
                    <div className="relative h-64 lg:h-96">
                      <Image src={featured.hero_image ?? "/images/placeholder.jpg"} alt={featured.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 50vw" />
                    </div>
                    <div className="p-8 flex flex-col justify-center">
                      {featured.category && (
                        <Eyebrow tone="light" className="mb-3">{featured.category.name}</Eyebrow>
                      )}
                      <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-sal mb-3 group-hover:text-sal-light transition-colors">{featured.title}</h2>
                      <p className="text-charcoal/60 mb-4 line-clamp-3">{featured.excerpt}</p>
                      <div className="flex items-center gap-4 text-sm font-mono text-charcoal/40">
                        <span className="flex items-center gap-1"><User size={14} /> {featured.author_name}</span>
                        {featured.reading_time && <span className="flex items-center gap-1"><Clock size={14} /> {featured.reading_time} min</span>}
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-sal font-medium text-sm">
                        Read Article <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
                </Reveal>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.map((blog, index) => (
                  <Reveal key={blog.id} delay={Math.min(index * 80, 320)}>
                  <Link href={`/blog/${blog.slug}`} className="group">
                    <div className="relative h-52 overflow-hidden mb-4 border border-ink/10">
                      <Image src={blog.hero_image ?? "/images/placeholder.jpg"} alt={blog.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                      {blog.category && (
                        <div className="absolute top-3 left-3">
                          <span className="bg-paper/95 text-sal text-xs font-mono font-medium px-3 py-1 rounded-sm">{blog.category.name}</span>
                        </div>
                      )}
                    </div>
                    <h2 className="font-serif text-lg font-semibold text-sal mb-2 group-hover:text-brass transition-colors line-clamp-2">{blog.title}</h2>
                    <p className="text-charcoal/60 text-sm line-clamp-2 mb-3">{blog.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs font-mono text-charcoal/40">
                      <span>{blog.author_name}</span>
                      {blog.reading_time && <span>{blog.reading_time} min read</span>}
                      {blog.published_at && <span>{formatDate(blog.published_at)}</span>}
                    </div>
                  </Link>
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
