"use client";
import { Phone, User, Calendar, MessageSquare, Zap, Clock } from "lucide-react";

const features = [
  {
    icon: Phone,
    title: "24/7 Call Answering",
    description: "Never miss a customer call again. Our AI picks up every call, any time of day or night — even holidays.",
    accent: "#ff6b00",
    gradient: "from-[#ff6b00]/10 to-[#e91e8c]/5",
  },
  {
    icon: User,
    title: "Lead Capture",
    description: "Automatically collect caller name, number, service need, and location — every single time.",
    accent: "#e91e8c",
    gradient: "from-[#e91e8c]/10 to-[#7c3aed]/5",
  },
  {
    icon: Zap,
    title: "Lead Qualification",
    description: "Smart qualifying questions filter serious customers from tire-kickers so your team only calls back real opportunities.",
    accent: "#7c3aed",
    gradient: "from-[#7c3aed]/10 to-[#2563eb]/5",
  },
  {
    icon: Calendar,
    title: "Appointment Booking",
    description: "Book appointments directly into your calendar without any human involvement.",
    accent: "#2563eb",
    gradient: "from-[#2563eb]/10 to-[#00b4d8]/5",
  },
  {
    icon: MessageSquare,
    title: "SMS Follow-Up",
    description: "Automated follow-up texts keep leads warm and move them toward a booked job.",
    accent: "#00b4d8",
    gradient: "from-[#00b4d8]/10 to-[#00d4ff]/5",
  },
  {
    icon: Clock,
    title: "Business Automation",
    description: "Connect with your existing tools. CRM, dispatch software, and more — all in one seamless workflow.",
    accent: "#00d4ff",
    gradient: "from-[#00d4ff]/10 to-[#7c3aed]/5",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-28 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-10 blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #e91e8c 0%, #7c3aed 50%, transparent 80%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-xs text-white/30 uppercase tracking-[0.25em] mb-4">Everything You Need</p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Built for service businesses
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #ff6b00, #e91e8c)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              that can&apos;t afford to miss calls.
            </span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-lg">
            Every feature designed to turn missed calls into booked jobs — automatically.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group relative rounded-2xl p-7 glass-card glass-card-hover"
                style={{ border: `1px solid rgba(255,255,255,0.06)` }}
              >
                {/* Accent gradient background */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                {/* Icon */}
                <div
                  className="relative z-10 w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: `${f.accent}18`,
                    border: `1px solid ${f.accent}30`,
                  }}
                >
                  <Icon size={20} style={{ color: f.accent }} />
                </div>

                <h3
                  className="relative z-10 text-lg font-semibold text-white mb-3"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  {f.title}
                </h3>
                <p className="relative z-10 text-sm text-white/45 leading-relaxed">{f.description}</p>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, ${f.accent}60, transparent)` }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
