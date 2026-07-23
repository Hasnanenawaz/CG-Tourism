import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - Chhattisgarh Travel",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-20 bg-paper">
      <section className="bg-sal pt-16 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl font-serif font-semibold text-paper">Privacy Policy</h1>
        </div>
      </section>
      <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-semibold prose-headings:text-sal prose-p:text-charcoal/80 prose-a:text-rust">
          <p className="text-charcoal/40 text-sm font-mono">Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>
          <h2>Information We Collect</h2>
          <p>When you use CG Travel, we may collect personal information such as your name, email address, and travel preferences when you register, subscribe to our newsletter, or contact us.</p>
          <h2>How We Use Your Information</h2>
          <p>We use your information to provide and improve our services, send travel updates and offers (only if you opt in), respond to your inquiries, and personalize your experience.</p>
          <h2>Data Storage</h2>
          <p>Your data is stored securely using Supabase (PostgreSQL) with industry-standard encryption. We do not sell your personal data to third parties.</p>
          <h2>Cookies</h2>
          <p>We use essential cookies to maintain your session and authentication. We do not use tracking cookies for advertising purposes.</p>
          <h2>Your Rights</h2>
          <p>You have the right to access, correct, or delete your personal data at any time. Contact us at hello@cgtravel.in to exercise these rights.</p>
          <h2>Contact</h2>
          <p>For privacy-related questions, email us at hello@cgtravel.in.</p>
        </div>
      </section>
    </div>
  );
}
