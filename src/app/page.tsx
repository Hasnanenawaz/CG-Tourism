import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { TrendingDestinations } from "@/components/home/trending-destinations";
import { PopularPackages } from "@/components/home/popular-packages";
import { InteractiveMap } from "@/components/home/interactive-map";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { Festivals } from "@/components/home/festivals";
import { HiddenGems } from "@/components/home/hidden-gems";
import { AiPlannerCta } from "@/components/home/ai-planner-cta";
import { Testimonials } from "@/components/home/testimonials";
import { FeaturedBlogs } from "@/components/home/featured-blogs";
import { NewsletterForm } from "@/components/home/newsletter-form";
import { getTrendingDestinations, getFeaturedDestinations } from "@/lib/queries/destinations";
import { getFeaturedPackages } from "@/lib/queries/packages";
import { getUpcomingEvents } from "@/lib/queries/events";
import { getFeaturedBlogs } from "@/lib/queries/blogs";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL, SITE_NAME } from "@/lib/constants";
import { DEMO_DESTINATIONS, DEMO_PACKAGES, DEMO_EVENTS, DEMO_BLOGS } from "@/data/demo-content";

export const revalidate = 21600;

export const metadata: Metadata = {
  title: "Chhattisgarh Travel - Discover the Hidden Gem of India",
  description: "Explore Chhattisgarh's breathtaking waterfalls, wildlife sanctuaries, tribal culture, and ancient temples. Plan your perfect trip with our AI-powered travel planner.",
  alternates: { canonical: SITE_URL },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default async function HomePage() {
  const [trendingData, featuredData, packagesData, eventsData, blogsData] = await Promise.all([
    getTrendingDestinations(),
    getFeaturedDestinations(),
    getFeaturedPackages(),
    getUpcomingEvents(6),
    getFeaturedBlogs(),
  ]);

  // Fall back to demo content until real Supabase data exists — swaps out automatically once it does.
  const trending = trendingData.length ? trendingData : DEMO_DESTINATIONS;
  const featured = featuredData.length ? featuredData : DEMO_DESTINATIONS;
  const packages = packagesData.length ? packagesData : DEMO_PACKAGES;
  const events = eventsData.length ? eventsData : DEMO_EVENTS;
  const blogs = blogsData.length ? blogsData : DEMO_BLOGS;

  return (
    <>
      <JsonLd data={websiteJsonLd} />
      <Hero />
      <TrendingDestinations destinations={trending} />
      <PopularPackages packages={packages} />
      <InteractiveMap />
      <WhyChooseUs />
      <HiddenGems destinations={featured.slice(0, 3)} />
      <Festivals events={events} />
      <AiPlannerCta />
      <Testimonials />
      <FeaturedBlogs blogs={blogs} />
      <NewsletterForm />
    </>
  );
}
