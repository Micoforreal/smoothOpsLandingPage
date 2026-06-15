"use client";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

const tiers = [
  {
    label: "Setup Fee",
    price: "$500",
    period: "One-time setup",
    description: "Full system configuration, voice setup, and integration with your calendar and CRM.",
    features: [
      "Custom AI voice configuration",
      "Calendar integration",
      "CRM connection",
      "Call routing setup",
      "SMS template setup",
    ],
    accent: "#ff6b00",
    highlight: false,
  },
  {
    label: "Monthly",
    price: "$250",
    period: "Per month",
    description: "Everything running 24/7. Unlimited calls, leads captured, and appointments booked.",
    features: [
      "24/7 call answering",
      "Unlimited call volume",
      "Lead capture & qualification",
      "Appointment booking",
      "Automated SMS follow-up",
      "Monthly performance report",
    ],
    accent: "#e91e8c",
    highlight: true,
  },
  {
    label: "Try It Risk-Free",
    price: "24 Hours",
    period: "Free Trial",
    description: "See the system working live on your business before you commit to anything.",
    features: [
      "Full system live on your line",
      "Real calls answered",
      "Leads captured for you",
      "No credit card required",
    ],
    accent: "#00d4ff",
    highlight: false,
    isTrial: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-28 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full opacity-10 blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #e91e8c 0%, #7c3aed 50%, transparent 80%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs text-white/30 uppercase tracking-[0.25em] mb-4">Simple, Transparent Pricing</p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Straightforward pricing.
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #ff6b00, #e91e8c)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              No surprises.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.label}
              className={`relative rounded-2xl p-8 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                tier.highlight ? "ring-1 ring-[#e91e8c]/40" : ""
              }`}
              style={{
                background: tier.highlight
                  ? "linear-gradient(135deg, rgba(233,30,140,0.08) 0%, rgba(124,58,237,0.08) 100%)"
                  : "rgba(255,255,255,0.025)",
                border: tier.highlight ? "1px solid rgba(233,30,140,0.25)" : "1px solid rgba(255,255,255,0.06)",
                backdropFilter: "blur(20px)",
                boxShadow: tier.highlight
                  ? "0 0 60px rgba(233,30,140,0.1), 0 30px 60px rgba(0,0,0,0.4)"
                  : "0 20px 40px rgba(0,0,0,0.3)",
              }}
            >
              {tier.highlight && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold text-white"
                  style={{ background: "linear-gradient(135deg, #e91e8c, #7c3aed)" }}
                >
                  Most Popular
                </div>
              )}

              <p className="text-sm text-white/40 mb-2">{tier.label}</p>
              <div className="mb-1">
                <span
                  className="text-5xl font-bold"
                  style={{
                    fontFamily: "var(--font-outfit)",
                    color: tier.isTrial ? tier.accent : "white",
                    ...(tier.isTrial
                      ? {
                          background: `linear-gradient(135deg, ${tier.accent}, #7c3aed)`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }
                      : {}),
                  }}
                >
                  {tier.price}
                </span>
              </div>
              <p className="text-sm text-white/30 mb-6">{tier.period}</p>
              <p className="text-sm text-white/50 leading-relaxed mb-8 flex-1">{tier.description}</p>

              <ul className="space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-white/60">
                    <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: tier.accent }} />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="#contact"
                id={`pricing-cta-${tier.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="flex items-center justify-center gap-2 w-full py-3.5 text-sm font-semibold text-white rounded-xl transition-all duration-200"
                style={
                  tier.highlight
                    ? {
                        background: "linear-gradient(135deg, #e91e8c, #7c3aed)",
                        boxShadow: "0 0 30px rgba(233,30,140,0.3)",
                      }
                    : {
                        background: `${tier.accent}18`,
                        border: `1px solid ${tier.accent}30`,
                      }
                }
              >
                {tier.isTrial ? "Start Free Trial" : "Get Started"}
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-white/25 mt-8">
          No long-term contracts. Cancel anytime. Questions?{" "}
          <Link href="#faq" className="text-white/40 hover:text-white/60 transition-colors underline">
            See our FAQ.
          </Link>
        </p>
      </div>
    </section>
  );
}
