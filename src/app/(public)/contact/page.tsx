"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) { setStatus("success"); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }
      else throw new Error("Failed");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-paper">
      <section className="bg-sal pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow className="mb-4">Get in touch</Eyebrow>
          <h1 className="text-4xl sm:text-5xl font-serif font-semibold text-paper mb-3">Contact Us</h1>
          <p className="text-paper/70 text-lg">We&apos;d love to help you plan your perfect Chhattisgarh trip.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              {status === "success" ? (
                <div className="bg-sal/10 border border-sal/30 p-8 text-center">
                  <h2 className="text-2xl font-serif font-semibold text-sal mb-2">Message Sent!</h2>
                  <p className="text-sal">We&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-charcoal/70 mb-1">Name</label>
                      <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full px-4 py-3 border border-ink/15 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-rust" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal/70 mb-1">Email</label>
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="w-full px-4 py-3 border border-ink/15 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-rust" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-charcoal/70 mb-1">Phone (optional)</label>
                      <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 border border-ink/15 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-rust" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal/70 mb-1">Subject</label>
                      <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-3 border border-ink/15 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-rust" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal/70 mb-1">Message</label>
                    <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={5} className="w-full px-4 py-3 border border-ink/15 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-rust resize-none" />
                  </div>
                  {status === "error" && <p className="text-rust-dark text-sm">Something went wrong. Please try again.</p>}
                  <button type="submit" disabled={status === "loading"} className="flex items-center gap-2 bg-ink text-paper px-8 py-3 rounded-sm font-medium hover:bg-sal transition-colors disabled:opacity-70">
                    <Send size={16} />
                    {status === "loading" ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-4">
              <div className="bg-paper-dim border border-ink/10 p-6">
                <h3 className="font-serif text-lg font-semibold text-sal mb-4">Get in Touch</h3>
                <div className="space-y-3 text-sm text-charcoal/70">
                  <div className="flex items-start gap-3"><MapPin size={16} className="text-brass mt-0.5 shrink-0" /><span>Raipur, Chhattisgarh, India - 492001</span></div>
                  <div className="flex items-center gap-3"><Phone size={16} className="text-brass shrink-0" /><span>+91 98765 43210</span></div>
                  <div className="flex items-center gap-3"><Mail size={16} className="text-brass shrink-0" /><span>hello@cgtravel.in</span></div>
                </div>
              </div>
              <div className="bg-ink border border-ink/10 p-6 text-center">
                <h3 className="font-serif text-lg font-semibold text-paper mb-2">Plan with AI</h3>
                <p className="text-paper/70 text-sm mb-4">Let our AI create a personalized itinerary instantly.</p>
                <a href="/ai-planner" className="block bg-rust text-paper py-2.5 rounded-sm text-sm font-medium hover:bg-rust-dark transition-colors">Try AI Planner</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
