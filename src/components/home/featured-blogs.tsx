import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, User } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { Blog } from "@/lib/types";

interface FeaturedBlogsProps {
  blogs: Blog[];
}

export function FeaturedBlogs({ blogs }: FeaturedBlogsProps) {
  if (!blogs.length) return null;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex items-end justify-between mb-12">
          <div>
            <Eyebrow tone="light" className="mb-2">Travel stories</Eyebrow>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-sal">
              Travel stories,
              <span className="block italic font-normal">told slowly.</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden sm:flex items-center gap-2 text-sm font-medium text-sal hover:text-rust transition-colors"
          >
            All Articles <ArrowRight size={16} />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.slice(0, 3).map((blog, index) => (
            <Reveal key={blog.id} delay={index * 100} className={index === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
            <Link
              href={`/blog/${blog.slug}`}
              className="group block"
            >
              <div className="relative h-52 sm:h-60 overflow-hidden mb-4 border border-ink/10">
                <Image
                  src={blog.hero_image ?? "/images/placeholder.jpg"}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {blog.category && (
                  <div className="absolute top-3 left-3">
                    <span className="bg-paper/95 text-sal text-xs font-mono font-medium px-3 py-1 rounded-sm">
                      {blog.category.name}
                    </span>
                  </div>
                )}
              </div>
              <h3 className="font-serif text-lg font-semibold text-sal mb-2 group-hover:text-rust transition-colors line-clamp-2">
                {blog.title}
              </h3>
              <p className="text-charcoal/50 text-sm mb-3 line-clamp-2">{blog.excerpt}</p>
              <div className="flex items-center gap-4 text-xs font-mono text-charcoal/40">
                <span className="flex items-center gap-1"><User size={12} /> {blog.author_name}</span>
                {blog.reading_time && (
                  <span className="flex items-center gap-1"><Clock size={12} /> {blog.reading_time} min read</span>
                )}
                {blog.published_at && (
                  <span>{formatDate(blog.published_at)}</span>
                )}
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
