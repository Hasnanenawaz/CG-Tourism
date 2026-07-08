import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Chhattisgarh Travel",
  description: "Learn about our mission to showcase the beauty and culture of Chhattisgarh to the world.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20 bg-white">
      <section className="bg-[#1a3d2b] pt-16 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">About CG Travel</h1>
          <p className="text-white/70 text-lg leading-relaxed">
            We are passionate travel enthusiasts dedicated to revealing the hidden treasures of Chhattisgarh to the world.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-[#1a3d2b]">
          <h2>Our Mission</h2>
          <p>
            Chhattisgarh is one of India's most breathtaking yet underexplored destinations. From the thundering Chitrakote Falls to the ancient Buddhist city of Sirpur, from the lush Kanger Valley National Park to the spiritual peaks of Dongargarh - this land holds wonders that deserve to be experienced.
          </p>
          <p>
            Our mission is simple: to connect thoughtful travelers with the authentic soul of Chhattisgarh. We work with local guides, tribal communities, and conservation-focused partners to create experiences that are meaningful, responsible, and unforgettable.
          </p>

          <h2>Why Chhattisgarh</h2>
          <p>
            Unlike over-touristed destinations, Chhattisgarh offers you the rare gift of genuine encounters. You can witness tribal festivals that have continued unchanged for centuries, explore waterfalls where you might be the only visitor, stay in palace hotels with personal service, and discover wildlife in sanctuaries that haven't been overrun.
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
      </section>
    </div>
  );
}
