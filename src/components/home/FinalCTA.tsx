import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 50% 50%, rgba(233,30,140,0.07) 0%, rgba(124,58,237,0.05) 50%, transparent 80%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div
          className="rounded-3xl px-8 py-16 text-center relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,107,0,0.05) 0%, rgba(233,30,140,0.08) 40%, rgba(124,58,237,0.05) 100%)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(20px)",
          }}
        >
          {/* Corner glows */}
          <div
            className="absolute -top-20 -left-20 w-40 h-40 rounded-full blur-[60px] opacity-30"
            style={{ background: "#ff6b00" }}
          />
          <div
            className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full blur-[60px] opacity-20"
            style={{ background: "#7c3aed" }}
          />

          <div className="relative z-10">
            <p className="text-xs text-white/30 uppercase tracking-[0.25em] mb-6">
              Ready to Stop Losing Leads?
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-5"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Ready to stop losing calls and
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #ff6b00, #e91e8c, #7c3aed)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                start booking more jobs?
              </span>
            </h2>
            <p className="text-white/40 mb-10 max-w-lg mx-auto text-lg leading-relaxed">
              Get started with your free 24-hour trial. No credit card. No contract. Just results.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="#pricing"
                id="final-cta-trial"
                className="flex items-center gap-2 px-8 py-4 text-sm font-semibold text-white rounded-xl transition-all duration-200 shadow-[0_0_40px_rgba(233,30,140,0.3)] hover:shadow-[0_0_60px_rgba(233,30,140,0.5)]"
                style={{ background: "linear-gradient(135deg, #e91e8c, #7c3aed)" }}
              >
                Start Free Trial
                <ArrowRight size={16} />
              </Link>
              <Link
                href="#demo"
                id="final-cta-demo"
                className="flex items-center gap-2 px-8 py-4 text-sm font-semibold text-white rounded-xl border border-white/10 bg-white/[0.05] hover:bg-white/[0.09] transition-all duration-200"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
