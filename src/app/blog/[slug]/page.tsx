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
  const blog = await getBlogBySlug(slug);
  if (!blog) return {};
  return generateBlogMetadata(blog);
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [blog, related] = await Promise.all([
    getBlogBySlug(slug),
    getRelatedBlogs(slug, 3),
  ]);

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
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 max-w-4xl mx-auto px-4 sm:px-6 pb-8">
            <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: blog.title }]} />
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          {blog.category && (
            <Link href={`/blog/category/${blog.category.slug}`} className="text-[#d4a017] text-sm font-medium uppercase tracking-widest hover:underline">
              {blog.category.name}
            </Link>
          )}
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#1a3d2b] mt-3 mb-4">{blog.title}</h1>
          <p className="text-gray-500 text-lg mb-6">{blog.excerpt}</p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 pb-6 border-b border-gray-100">
            <span className="flex items-center gap-1"><User size={14} /> {blog.author_name}</span>
            {blog.published_at && <span className="flex items-center gap-1"><Calendar size={14} /> {formatDate(blog.published_at)}</span>}
            {blog.reading_time && <span className="flex items-center gap-1"><Clock size={14} /> {blog.reading_time} min read</span>}
            {blog.tags && blog.tags.map((tag) => (
              <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs">{tag}</span>
            ))}
          </div>

          {/* Content */}
          <article
            className="prose prose-lg max-w-none mt-8 prose-headings:font-serif prose-headings:text-[#1a3d2b] prose-a:text-[#2d6a47] prose-strong:text-[#1a3d2b]"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* FAQs */}
          {blog.faqs && blog.faqs.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-serif font-bold text-[#1a3d2b] mb-6">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {blog.faqs.map((faq, i) => (
                  <details key={i} className="border border-gray-100 rounded-xl overflow-hidden group">
                    <summary className="flex items-center justify-between p-4 cursor-pointer text-[#1a3d2b] font-medium list-none">
                      {faq.question}
                      <ChevronDown size={16} className="text-gray-400 group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">{faq.answer}</div>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Related Posts */}
          {related.length > 0 && (
            <section className="mt-16 pt-10 border-t border-gray-100">
              <h2 className="text-2xl font-serif font-bold text-[#1a3d2b] mb-6">Related Articles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((post) => (
                  <Link key={post.id} href={`/blog/${post.slug}`} className="group">
                    <div className="relative h-40 rounded-xl overflow-hidden mb-3">
                      <Image src={post.hero_image ?? "/images/placeholder.jpg"} alt={post.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(max-width: 640px) 100vw, 33vw" />
                    </div>
                    <h3 className="font-serif text-sm font-bold text-[#1a3d2b] group-hover:text-[#d4a017] transition-colors line-clamp-2">{post.title}</h3>
                  </Link>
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
