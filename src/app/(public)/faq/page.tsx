import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { faqJsonLd } from "@/lib/seo";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "FAQ - Chhattisgarh Travel Questions Answered",
  description: "Common questions about visiting Chhattisgarh - best time to visit, how to reach, safety, and more.",
};

const FAQS = [
  { question: "What is the best time to visit Chhattisgarh?", answer: "October to March is the ideal time. The weather is pleasant, wildlife sightings are high, and all waterfalls are accessible. Monsoon (July-September) brings lush greenery but some roads may be difficult." },
  { question: "Is Chhattisgarh safe for tourists?", answer: "Yes, the tourist destinations in Chhattisgarh are safe and well-frequented. Popular places like Raipur, Jagdalpur, Mainpat, Kawardha, and Barnawapara are completely safe. Avoid venturing into interior forest areas without a licensed guide." },
  { question: "How do I reach Chitrakote Falls?", answer: "Chitrakote Falls is 40km from Jagdalpur. You can hire a taxi from Jagdalpur (around 800-1200 INR one-way) or take a state bus. The nearest airport is Jagdalpur (Vir Narayan Singh Airport), 50km away. From Raipur, it's a 3.5-4 hour drive." },
  { question: "What languages are spoken in Chhattisgarh?", answer: "Hindi is widely spoken and understood throughout Chhattisgarh. In tribal areas, local languages like Chhattisgarhi, Gondi, and Halbi are used. English is understood in major cities and tourist areas." },
  { question: "What is the currency and how do I pay?", answer: "Indian Rupee (INR) is the currency. Cards are accepted in major hotels and restaurants in Raipur and Jagdalpur. Carry sufficient cash for rural areas, tribal markets, and smaller hotels. ATMs are available in district headquarters." },
  { question: "Are tribal areas open to tourists?", answer: "Yes, many tribal areas welcome responsible tourists. Some areas near Jagdalpur and Bastar have excellent tribal tourism programs. We recommend booking through authorized guides who have community relationships and knowledge of local customs." },
  { question: "What should I pack for Chhattisgarh?", answer: "Light cotton clothes for summer, warm layers for winter evenings, sturdy walking shoes for forest trails, a hat and sunscreen, insect repellent, and a light rain jacket for unpredictable showers. A good camera for the landscapes." },
  { question: "Can I visit wildlife sanctuaries independently?", answer: "You can enter national parks and wildlife sanctuaries independently, but a local guide is highly recommended for the best experience and safety. Kanger Valley and Barnawapara both have licensed guides available at the entry gates." },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQS)} />
      <div className="min-h-screen pt-20 bg-paper">
        <section className="bg-sal pt-16 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <Eyebrow className="mb-4">Help &amp; answers</Eyebrow>
            <h1 className="text-4xl sm:text-5xl font-serif font-semibold text-paper mb-3">Frequently Asked Questions</h1>
            <p className="text-paper/70 text-lg">Everything you need to know before visiting Chhattisgarh.</p>
          </div>
        </section>

        <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal className="space-y-3">
            {FAQS.map((faq, i) => (
              <details key={i} className="border border-ink/10 overflow-hidden group bg-white">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                  <span className="font-serif text-sal font-semibold pr-4">{faq.question}</span>
                  <ChevronDown size={18} className="text-charcoal/40 group-open:rotate-180 transition-transform shrink-0" />
                </summary>
                <div className="px-5 pb-5 text-charcoal/70 leading-relaxed">{faq.answer}</div>
              </details>
            ))}
          </Reveal>
        </section>
      </div>
    </>
  );
}
