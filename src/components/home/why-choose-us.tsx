import { Shield, Tag, Headphones, Lock } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const FEATURES = [
  {
    icon: Shield,
    title: "Verified Local Guides",
    description: "Every guide is background-checked and trained to provide authentic, safe experiences.",
  },
  {
    icon: Tag,
    title: "Best Price Guarantee",
    description: "We match any lower price you find, or give you the difference in travel credits.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our travel experts are available round-the-clock to help you before, during, and after your trip.",
  },
  {
    icon: Lock,
    title: "Secure Payments",
    description: "All transactions are protected with bank-level encryption and fraud prevention.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1556648011-e01aca870a81?w=1920&q=80')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1e2b1f]/80 via-[#1e2b1f]/70 to-[#1e2b1f]/85" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-14">
          <p className="text-[#b9544d] text-sm font-accent font-medium tracking-widest uppercase mb-2">
            Why Travel With Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Built for travelers,
            <span className="block italic font-normal text-[#c9756f]">your journey, our promise.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 100} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-5 transition-all duration-300 group-hover:bg-[#b9544d]/20 group-hover:scale-110">
                <f.icon size={28} className="text-[#c9756f]" />
              </div>
              <h3 className="text-white font-serif text-lg font-bold mb-2">{f.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{f.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
