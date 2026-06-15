"use client";
import { PhoneIncoming, MessageCircle, CalendarCheck, Send } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "We Answer",
    description: "Our AI receptionist answers every call 24/7. Customers always reach a live, intelligent voice.",
    icon: PhoneIncoming,
    accent: "#ff6b00",
  },
  {
    number: "02",
    title: "Qualify & Capture",
    description: "We qualify the caller and capture their information — service need, location, urgency, and contact details.",
    icon: MessageCircle,
    accent: "#e91e8c",
  },
  {
    number: "03",
    title: "Book or Route",
    description: "We book appointments directly into your calendar, or route the call to the right person on your team.",
    icon: CalendarCheck,
    accent: "#7c3aed",
  },
  {
    number: "04",
    title: "Follow Up",
    description: "We follow up via text automatically so you close more jobs without lifting a finger.",
    icon: Send,
    accent: "#00d4ff",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 relative overflow-hidden">
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full opacity-10 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #00d4ff 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs text-white/30 uppercase tracking-[0.25em] mb-4">How It Works</p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            From missed call to booked job
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #7c3aed, #00d4ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              in four steps.
            </span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="group flex flex-col items-center text-center">
                {/* Icon circle */}
                <div className="relative mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center relative z-10 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${step.accent}15`,
                      border: `1px solid ${step.accent}30`,
                      boxShadow: `0 0 30px ${step.accent}20`,
                    }}
                  >
                    <Icon size={24} style={{ color: step.accent }} />
                  </div>
                  {/* Number badge */}
                  <div
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white z-20"
                    style={{ background: step.accent }}
                  >
                    {i + 1}
                  </div>
                </div>

                {/* Content */}
                <div
                  className="rounded-2xl p-6 glass-card w-full"
                  style={{ border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <p className="text-xs font-mono text-white/20 mb-2">{step.number}</p>
                  <h3
                    className="text-lg font-semibold text-white mb-3"
                    style={{ fontFamily: "var(--font-outfit)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
