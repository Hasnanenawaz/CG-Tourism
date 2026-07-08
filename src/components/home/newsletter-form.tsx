"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage("Welcome aboard! You'll receive our best travel stories.");
        setEmail("");
        setName("");
      } else {
        throw new Error(data.error ?? "Failed to subscribe");
      }
    } catch (err: unknown) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <section className="py-20 bg-[#faf8f3]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[#b9544d] text-sm font-medium tracking-widest uppercase mb-2">
          Stay Connected
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1a3d2b] mb-4">
          Become a Chhattisgarh Explorer
        </h2>
        <p className="text-gray-500 mb-8 leading-relaxed">
          Get curated travel guides, hidden gem discoveries, festival alerts, and exclusive package deals delivered to your inbox.
        </p>

        {status === "success" ? (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-green-700">
            {message}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3d2b]"
            />
            <input
              type="email"
              placeholder="Your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3d2b]"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="flex items-center justify-center gap-2 bg-[#1a3d2b] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#2d6a47] transition-colors disabled:opacity-70"
            >
              <Send size={16} />
              {status === "loading" ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
        )}

        {status === "error" && (
          <p className="mt-3 text-red-500 text-sm">{message}</p>
        )}
      </div>
    </section>
  );
}
