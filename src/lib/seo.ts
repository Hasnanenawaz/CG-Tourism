import { SITE_NAME, SITE_URL } from "./constants";
import type { Destination, Blog, Package, Hotel, Event } from "./types";

export function generateDestinationMetadata(destination: Destination) {
  return {
    title: destination.meta_title ?? `${destination.name} Tourism - ${SITE_NAME}`,
    description:
      destination.meta_description ??
      destination.description.slice(0, 160),
    keywords: destination.keywords?.join(", "),
    openGraph: {
      title: destination.meta_title ?? `${destination.name} - Chhattisgarh Tourism`,
      description: destination.meta_description ?? destination.description.slice(0, 160),
      images: destination.og_image ?? destination.hero_image ?? undefined,
      url: `${SITE_URL}/chhattisgarh/${destination.slug}`,
    },
    alternates: { canonical: `${SITE_URL}/chhattisgarh/${destination.slug}` },
  };
}

export function generateBlogMetadata(blog: Blog) {
  return {
    title: blog.meta_title ?? blog.title,
    description: blog.meta_description ?? blog.excerpt,
    keywords: blog.keywords?.join(", "),
    openGraph: {
      title: blog.meta_title ?? blog.title,
      description: blog.meta_description ?? blog.excerpt,
      images: blog.hero_image ?? undefined,
      url: `${SITE_URL}/blog/${blog.slug}`,
      type: "article",
      publishedTime: blog.published_at ?? undefined,
      authors: [blog.author_name],
    },
    alternates: { canonical: `${SITE_URL}/blog/${blog.slug}` },
  };
}

export function generatePackageMetadata(pkg: Package) {
  return {
    title: pkg.meta_title ?? `${pkg.name} - ${SITE_NAME}`,
    description: pkg.meta_description ?? pkg.short_description ?? pkg.description.slice(0, 160),
    openGraph: {
      title: pkg.meta_title ?? pkg.name,
      description: pkg.meta_description ?? pkg.description.slice(0, 160),
      images: pkg.hero_image ?? undefined,
      url: `${SITE_URL}/packages/${pkg.slug}`,
    },
    alternates: { canonical: `${SITE_URL}/packages/${pkg.slug}` },
  };
}

export function destinationJsonLd(destination: Destination) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: destination.name,
    description: destination.description,
    url: `${SITE_URL}/chhattisgarh/${destination.slug}`,
    image: destination.hero_image,
    geo: destination.latitude
      ? {
          "@type": "GeoCoordinates",
          latitude: destination.latitude,
          longitude: destination.longitude,
        }
      : undefined,
    containedInPlace: {
      "@type": "State",
      name: "Chhattisgarh",
      containedInPlace: {
        "@type": "Country",
        name: "India",
      },
    },
  };
}

export function blogJsonLd(blog: Blog) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt,
    image: blog.hero_image,
    url: `${SITE_URL}/blog/${blog.slug}`,
    datePublished: blog.published_at,
    dateModified: blog.updated_at,
    author: {
      "@type": "Person",
      name: blog.author_name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
    },
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
