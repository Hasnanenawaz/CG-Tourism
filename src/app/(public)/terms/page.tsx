import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service - Chhattisgarh Travel",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-20 bg-paper">
      <section className="bg-sal pt-16 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl font-serif font-semibold text-paper">Terms of Service</h1>
        </div>
      </section>
      <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-semibold prose-headings:text-sal prose-p:text-charcoal/80 prose-a:text-rust">
          <p className="text-charcoal/40 text-sm font-mono">Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>
          <h2>Acceptance of Terms</h2>
          <p>By using CG Travel, you agree to these Terms of Service. If you disagree, please do not use our platform.</p>
          <h2>Use of Services</h2>
          <p>Our platform provides travel information, package bookings, and AI-powered trip planning for Chhattisgarh. You agree to use these services lawfully and not to misuse the platform.</p>
          <h2>Accuracy of Information</h2>
          <p>We strive to provide accurate information. However, travel conditions can change. Always verify critical details like timings, prices, and accessibility directly with service providers before your trip.</p>
          <h2>AI Planner</h2>
          <p>The AI Trip Planner provides suggestions grounded in our verified database. It is an informational tool, not a substitute for professional travel advice. Actual prices and availability may vary.</p>
          <h2>Bookings</h2>
          <p>When you book a package, you enter into a contract with CG Travel. All bookings are subject to availability and our cancellation policy communicated at time of booking.</p>
          <h2>Limitation of Liability</h2>
          <p>CG Travel is not responsible for changes in travel conditions, natural events, or third-party service providers beyond our control.</p>
          <h2>Contact</h2>
          <p>Questions about these Terms? Email hello@cgtravel.in.</p>
        </div>
      </section>
    </div>
  );
}
