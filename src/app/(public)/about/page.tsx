import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SalMotif } from "@/components/ui/sal-motif";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "About Us - Chhattisgarh Travel",
  description: "Learn about our mission to showcase the beauty and culture of Chhattisgarh to the world.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20 bg-paper">
      <section className="relative bg-sal pt-16 pb-16 overflow-hidden">
        <SalMotif className="pointer-events-none absolute -right-10 bottom-0 h-72 w-56 text-paper/[0.05] hidden lg:block" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Eyebrow className="justify-center mb-4">Our story</Eyebrow>
          <h1 className="text-4xl sm:text-5xl font-serif font-semibold text-paper mb-4">
            About <span className="italic font-normal text-rust-light">CG Travel</span>
          </h1>
          <p className="text-paper/70 text-lg leading-relaxed">
            We are passionate travel enthusiasts dedicated to revealing the hidden treasures of Chhattisgarh to the world.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-semibold prose-headings:text-sal prose-p:text-charcoal/80 prose-li:text-charcoal/80 prose-strong:text-ink">
            <h2>Our Mission</h2>
            <p>
              Chhattisgarh is one of India&apos;s most breathtaking yet underexplored destinations. From the thundering Chitrakote Falls to the ancient Buddhist city of Sirpur, from the lush Kanger Valley National Park to the spiritual peaks of Dongargarh - this land holds wonders that deserve to be experienced.
            </p>
            <p>
              Our mission is simple: to connect thoughtful travelers with the authentic soul of Chhattisgarh. We work with local guides, tribal communities, and conservation-focused partners to create experiences that are meaningful, responsible, and unforgettable.
            </p>

            <h2>Why Chhattisgarh</h2>
            <p>
              Unlike over-touristed destinations, Chhattisgarh offers you the rare gift of genuine encounters. You can witness tribal festivals that have continued unchanged for centuries, explore waterfalls where you might be the only visitor, stay in palace hotels with personal service, and discover wildlife in sanctuaries that haven&apos;t been overrun.
            </p>

            <h2>Our Promise</h2>
            <ul>
              <li>Every guide is trained, background-checked, and locally employed</li>
              <li>We support community tourism initiatives and tribal art preservation</li>
              <li>All our destination information is verified on the ground</li>
              <li>We use AI to personalize recommendations, but never at the expense of accuracy</li>
              <li>24/7 support throughout your journey</li>
            </ul>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
