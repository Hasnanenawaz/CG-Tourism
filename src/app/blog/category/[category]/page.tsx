import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, User } from "lucide-react";
import { getBlogsByCategory, getAllCategories } from "@/lib/queries/blogs";
import { createStaticClient } from "@/lib/supabase/static";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { formatDate } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  try {
    const supabase = createStaticClient();
    const { data } = await supabase.from("blog_categories").select("slug");
    return (data ?? []).map((c) => ({ category: c.slug }));
  } catch { return []; }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cats = await getAllCategories();
  const cat = cats.find((c) => c.slug === category);
  if (!cat) return {};
  return {
    title: `${cat.name} - Chhattisgarh Travel Blog`,
    description: cat.description ?? `Read all ${cat.name} articles about Chhattisgarh travel.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const [cats, blogs] = await Promise.all([getAllCategories(), getBlogsByCategory(category)]);
  const cat = cats.find((c) => c.slug === category);
  if (!cat) notFound();

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-sal pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: cat.name }]} />
          <h1 className="text-4xl font-serif font-semibold text-paper mt-6 mb-2">{cat.name}</h1>
          {cat.description && <p className="text-paper/70">{cat.description}</p>}
        </div>
      </section>
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {blogs.length === 0 ? (
          <div className="text-center py-20 text-charcoal/40">No posts in this category yet.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog, index) => (
              <Reveal key={blog.id} delay={Math.min(index * 80, 320)}>
              <Link href={`/blog/${blog.slug}`} className="group block">
                <div className="relative h-48 overflow-hidden mb-4 border border-ink/10">
                  <Image src={blog.hero_image ?? "/images/placeholder.jpg"} alt={blog.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                </div>
                <h2 className="font-serif text-lg font-semibold text-sal mb-2 group-hover:text-brass transition-colors line-clamp-2">{blog.title}</h2>
                <div className="flex items-center gap-3 text-xs font-mono text-charcoal/40">
                  <span className="flex items-center gap-1"><User size={12} /> {blog.author_name}</span>
                  {blog.reading_time && <span className="flex items-center gap-1"><Clock size={12} /> {blog.reading_time} min read</span>}
                </div>
              </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
