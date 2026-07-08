"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, RotateCcw } from "lucide-react";

const QUICK_STARTS = [
  "Plan a 4-day Bastar trip in November for a couple. Mid-budget.",
  "3-day family weekend from Raipur — kids 8 & 12. Include Gangrel and Sirpur.",
  "Photography-focused 5-day monsoon waterfall circuit.",
  "Wildlife safari trip: Barnawapara + Achanakmar tigers, 5 days.",
  "Mainpat monastery retreat weekend from Bilaspur.",
];

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AiPlannerPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q && messages.length === 0) {
      setInput(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const userQuery = text ?? input;
    if (!userQuery.trim() || loading) return;
    setInput("");
    const newMessages: Message[] = [...messages, { role: "user", content: userQuery }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch("/api/ai-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: userQuery }),
      });
      const data = await res.json();
      setMessages([...newMessages, { role: "assistant", content: data.plan ?? data.error ?? "Sorry, I could not generate a plan. Please try again." }]);
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "Sorry, something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#faf8f3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[#b9544d] text-sm font-medium tracking-[0.2em] uppercase mb-2">
            AI itinerary planner
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#1a3d2b] leading-tight">
            Describe your trip. We&apos;ll draft
            <span className="block italic font-normal">the plan.</span>
          </h1>
          <p className="text-gray-500 mt-4 max-w-xl">
            Editorial-grade itineraries with day-by-day plans, stays, budgets, and food — sourced from our full Chhattisgarh knowledge base.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), sendMessage())}
              placeholder="Plan a 4-day Bastar trip in November..."
              rows={5}
              className="w-full bg-white text-sm p-4 border border-gray-200 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-[#1a3d2b] text-gray-700 placeholder-gray-400"
            />

            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              className="mt-4 w-full flex items-center justify-center gap-2 bg-[#16211a] text-white py-3.5 rounded-full text-sm font-semibold tracking-wide hover:bg-[#1e2b1f] transition-colors disabled:opacity-50"
            >
              <Send size={16} />
              GENERATE ITINERARY
            </button>

            <p className="text-[#b9544d] text-xs font-medium tracking-[0.2em] uppercase mt-8 mb-3">
              Try a preset
            </p>
            <div className="space-y-2">
              {QUICK_STARTS.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="w-full text-left bg-white border border-gray-100 hover:border-[#1a3d2b]/30 text-sm text-gray-600 hover:text-[#1a3d2b] px-4 py-3 rounded-xl transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 min-h-[420px] flex flex-col">
            {messages.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-400">
                <Sparkles size={28} className="text-[#b9544d] mb-3" />
                <p className="text-sm italic">Your itinerary will appear here.</p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto space-y-4 max-h-[65vh]">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm font-bold ${msg.role === "user" ? "bg-[#1a3d2b] text-white" : "bg-[#b9544d] text-white"}`}>
                      {msg.role === "user" ? "Y" : "AI"}
                    </div>
                    <div className={`max-w-[85%] rounded-2xl p-4 text-sm ${msg.role === "user" ? "bg-[#1a3d2b] text-white" : "bg-[#faf8f3] text-gray-700"}`}>
                      {msg.role === "assistant" ? (
                        <div
                          className="whitespace-pre-wrap leading-relaxed"
                          dangerouslySetInnerHTML={{
                            __html: msg.content
                              .replace(/\n/g, "<br/>")
                              .replace(/##\s/g, "<strong>")
                              .replace(/\n/g, "</strong><br/>"),
                          }}
                        />
                      ) : (
                        msg.content
                      )}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#b9544d] text-white flex items-center justify-center text-sm font-bold">AI</div>
                    <div className="bg-[#faf8f3] rounded-2xl p-4 text-sm text-gray-500">Planning your trip...</div>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>
            )}

            {messages.length > 0 && (
              <button
                onClick={() => setMessages([])}
                className="mt-4 self-center flex items-center gap-2 text-gray-400 hover:text-gray-600 text-xs transition-colors"
              >
                <RotateCcw size={14} />
                Start over
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-8">AI responses are grounded in verified Chhattisgarh data. Always verify prices and availability before booking.</p>
      </div>
    </div>
  );
}
