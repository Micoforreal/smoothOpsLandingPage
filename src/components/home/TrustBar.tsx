"use client";
import { Phone, Users, Calendar, TrendingUp } from "lucide-react";

const items = [
  { icon: Phone, label: "Never miss a call" },
  { icon: Users, label: "Capture more leads" },
  { icon: Calendar, label: "Book more jobs" },
  { icon: TrendingUp, label: "Grow your business" },
];

export default function TrustBar() {
  return (
    <section className="py-6 border-y border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-white/25 uppercase tracking-widest whitespace-nowrap">
            Trusted by Service Businesses
          </p>
          <div className="flex flex-wrap justify-center md:justify-end gap-8">
            {items.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 text-sm text-white/40 hover:text-white/60 transition-colors">
                <Icon size={14} className="text-white/30" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
