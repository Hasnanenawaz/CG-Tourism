import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, User, Calendar, ChevronDown } from "lucide-react";
import { getBlogBySlug, getRelatedBlogs } from "@/lib/queries/blogs";
import { createStaticClient } from "@/lib/supabase/static";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { blogJsonLd, faqJsonLd, generateBlogMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { NewsletterForm } from "@/components/home/newsletter-form";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { DEMO_BLOGS } from "@/data/demo-content";

export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const supabase = createStaticClient();
    const { data } = await supabase.from("blogs").select("slug").eq("is_published", true);
    return (data ?? []).map((b) => ({ slug: b.slug }));
  } catch { return []; }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = (await getBlogBySlug(slug)) ?? DEMO_BLOGS.find((b) => b.slug === slug) ?? null;
  if (!blog) return {};
  return generateBlogMetadata(blog);
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [blogData, related] = await Promise.all([
    getBlogBySlug(slug),
    getRelatedBlogs(slug, 3),
  ]);
  const blog = blogData ?? DEMO_BLOGS.find((b) => b.slug === slug) ?? null;

  if (!blog) notFound();

  const mainJsonLd = blogJsonLd(blog);
  const faqData = blog.faqs ? faqJsonLd(blog.faqs) : null;

  return (
    <>
      <JsonLd data={mainJsonLd} />
      {faqData && <JsonLd data={faqData} />}

      <div className="min-h-screen pt-20">
        {/* Hero */}
        <section className="relative h-72 sm:h-96">
          <Image src={blog.hero_image ?? "/images/placeholder.jpg"} alt={blog.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 max-w-4xl mx-auto px-4 sm:px-6 pb-8">
            <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: blog.title }]} />
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          {blog.category && (
            <Link href={`/blog/category/${blog.category.slug}`} className="hover:underline">
              <Eyebrow tone="light">{blog.category.name}</Eyebrow>
            </Link>
          )}
          <h1 className="text-3xl sm:text-5xl font-serif font-semibold text-sal mt-3 mb-4">{blog.title}</h1>
          <p className="text-charcoal/60 text-lg mb-6 leading-relaxed">{blog.excerpt}</p>

          <div className="flex flex-wrap items-center gap-4 text-sm font-mono text-charcoal/40 pb-6 border-b border-ink/10">
            <span className="flex items-center gap-1"><User size={14} /> {blog.author_name}</span>
            {blog.published_at && <span className="flex items-center gap-1"><Calendar size={14} /> {formatDate(blog.published_at)}</span>}
            {blog.reading_time && <span className="flex items-center gap-1"><Clock size={14} /> {blog.reading_time} min read</span>}
            {blog.tags && blog.tags.map((tag) => (
              <span key={tag} className="bg-ink/5 text-charcoal/60 px-2 py-0.5 rounded-sm text-xs">{tag}</span>
            ))}
          </div>

          {/* Content */}
          <article
            className="prose prose-lg max-w-none mt-8 prose-headings:font-serif prose-headings:font-semibold prose-headings:text-sal prose-p:text-charcoal prose-p:leading-relaxed prose-a:text-sal-light prose-strong:text-sal"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* FAQs */}
          {blog.faqs && blog.faqs.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-serif font-semibold text-sal mb-6">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {blog.faqs.map((faq, i) => (
                  <details key={i} className="border border-ink/10 overflow-hidden group">
                    <summary className="flex items-center justify-between p-4 cursor-pointer text-sal font-medium list-none">
                      {faq.question}
                      <ChevronDown size={16} className="text-charcoal/40 group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="px-4 pb-4 text-charcoal/70 text-sm leading-relaxed">{faq.answer}</div>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Related Posts */}
          {related.length > 0 && (
            <section className="mt-16 pt-10 border-t border-ink/10">
              <h2 className="text-2xl font-serif font-semibold text-sal mb-6">Related Articles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((post, index) => (
                  <Reveal key={post.id} delay={index * 80}>
                  <Link href={`/blog/${post.slug}`} className="group block">
                    <div className="relative h-40 overflow-hidden mb-3 border border-ink/10">
                      <Image src={post.hero_image ?? "/images/placeholder.jpg"} alt={post.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(max-width: 640px) 100vw, 33vw" />
                    </div>
                    <h3 className="font-serif text-sm font-semibold text-sal group-hover:text-brass transition-colors line-clamp-2">{post.title}</h3>
                  </Link>
                  </Reveal>
                ))}
              </div>
            </section>
          )}
        </div>

        <NewsletterForm />
      </div>
    </>
  );
}
