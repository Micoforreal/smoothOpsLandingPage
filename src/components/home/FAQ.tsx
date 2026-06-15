"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How quickly can we get set up?",
    answer:
      "Most clients are fully live within 48 hours of signing up. We handle the entire setup — voice configuration, calendar integration, call routing, and SMS templates. You just approve the setup and we take it from there.",
  },
  {
    question: "Does it work for my type of HVAC business?",
    answer:
      "Yes. Our AI receptionist is specifically trained for HVAC service companies — whether you do residential, commercial, installation, maintenance, or emergency repairs. We customize the qualifying questions and booking flow to match how your business actually works.",
  },
  {
    question: "What happens to calls that need a human?",
    answer:
      "Any call that needs escalation gets routed directly to the right person on your team. You define the routing rules — after hours, emergency situations, or specific service types. The AI handles everything else.",
  },
  {
    question: "Can it integrate with my existing CRM or dispatch software?",
    answer:
      "Yes. We integrate with most popular CRMs and field service tools including ServiceTitan, Housecall Pro, Jobber, and others. Leads captured by the AI flow directly into your existing workflow automatically.",
  },
  {
    question: "What does the 24-hour free trial actually include?",
    answer:
      "The free trial is fully live — real calls, real qualification, real lead capture — on your actual business phone number. No sandbox, no demo environment. You see exactly what your customers will experience before committing to anything.",
  },
  {
    question: "Is there a long-term contract?",
    answer:
      "No long-term contracts. The service is month-to-month after the initial setup. You can cancel any time. We keep clients because the system works, not because of lock-in.",
  },
  {
    question: "What if I already have a receptionist?",
    answer:
      "The AI handles overflow, after-hours, and high-volume periods — so your existing team can focus on higher-value tasks. Most businesses use both. The AI never calls in sick, never takes a lunch break, and never puts a customer on hold.",
  },
  {
    question: "How is Make.com or n8n automation supported?",
    answer:
      "Every lead captured by the AI triggers a webhook that you can connect to Make.com, n8n, or Zapier. From there, you can route data to any tool in your stack — CRM, Slack, email, SMS, Google Sheets, and more.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28 relative overflow-hidden">
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #ff6b00 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs text-white/30 uppercase tracking-[0.25em] mb-4">FAQ</p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Common questions,
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #7c3aed, #00d4ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              straight answers.
            </span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden transition-all duration-300"
              style={{
                background: openIndex === i ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
                border: openIndex === i ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <button
                id={`faq-${i}`}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group"
              >
                <span className="text-base font-medium text-white/80 group-hover:text-white transition-colors">
                  {faq.question}
                </span>
                <div
                  className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{
                    background: openIndex === i ? "rgba(233,30,140,0.15)" : "rgba(255,255,255,0.05)",
                    border: openIndex === i ? "1px solid rgba(233,30,140,0.3)" : "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {openIndex === i ? (
                    <Minus size={14} className="text-[#e91e8c]" />
                  ) : (
                    <Plus size={14} className="text-white/40" />
                  )}
                </div>
              </button>

              {openIndex === i && (
                <div className="px-6 pb-6">
                  <p className="text-sm text-white/50 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
