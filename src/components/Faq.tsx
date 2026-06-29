"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What industries does PAIB work with?",
    a: "We partner with fintech, logistics, healthcare, and public-sector organizations across Pakistan — anywhere AI or blockchain can replace manual trust with verifiable systems.",
  },
  {
    q: "Do you build custom AI models or use existing APIs?",
    a: "Both. For most teams we fine-tune or orchestrate existing foundation models for speed; for specialized use cases, we train and deploy custom models on your own data.",
  },
  {
    q: "Is blockchain always part of the solution?",
    a: "No — we recommend it only when you genuinely need decentralization, auditability, or tamper-proof records. Otherwise we'll tell you a traditional database is the better, cheaper choice.",
  },
  {
    q: "How long does a typical engagement take?",
    a: "Discovery and architecture take 1–2 weeks. MVP builds typically ship in 4–8 weeks, with longer engagements for enterprise-grade infrastructure and audits.",
  },
  {
    q: "Can you work with our in-house engineering team?",
    a: "Yes — many engagements are embedded, with our engineers pairing directly with yours, plus pure advisory and audit-only engagements for teams who just need a second opinion.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-800/70 rounded-2xl border border-slate-800/70 bg-slate-900/30 backdrop-blur-sm">
      {faqs.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.q} className="px-6 sm:px-8">
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-sm font-medium text-slate-100 sm:text-base">
                {item.q}
              </span>
              <span
                className={`flex h-7 w-7 flex-none items-center justify-center rounded-full border border-slate-700 text-emerald-300 transition-transform duration-300 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? "max-h-40 pb-6" : "max-h-0"
              }`}
            >
              <p className="text-sm leading-relaxed text-slate-400">
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}