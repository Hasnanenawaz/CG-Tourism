import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, User } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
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
            <p className="text-[#b9544d] text-sm font-accent font-medium tracking-widest uppercase mb-2">
              Travel Stories
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1a3d2b]">
              Travel stories,
              <span className="block italic font-normal">told slowly.</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden sm:flex items-center gap-2 text-sm font-medium text-[#1a3d2b] hover:text-[#b9544d] transition-colors"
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
              <div className="relative h-52 sm:h-60 rounded-2xl overflow-hidden mb-4">
                <Image
                  src={blog.hero_image ?? "/images/placeholder.jpg"}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {blog.category && (
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 text-[#1a3d2b] text-xs font-medium px-3 py-1 rounded-full">
                      {blog.category.name}
                    </span>
                  </div>
                )}
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1a3d2b] mb-2 group-hover:text-[#b9544d] transition-colors line-clamp-2">
                {blog.title}
              </h3>
              <p className="text-gray-500 text-sm mb-3 line-clamp-2">{blog.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-gray-400">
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
