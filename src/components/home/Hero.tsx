"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Play, ArrowRight, Phone, User, Calendar } from "lucide-react";

const stats = [
  { icon: Phone, label: "24/7 Call Answering" },
  { icon: User, label: "Lead Qualification" },
  { icon: Calendar, label: "Appointment Booking" },
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { left, top, width, height } = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - left) / width) * 100;
      const y = ((e.clientY - top) / height) * 100;
      heroRef.current.style.setProperty("--mx", `${x}%`);
      heroRef.current.style.setProperty("--my", `${y}%`);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at var(--mx, 50%) var(--my, 40%), rgba(233,30,140,0.08) 0%, rgba(124,58,237,0.06) 40%, transparent 70%), #06060a",
      }}
    >
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]"
          style={{ background: "radial-gradient(circle, #ff6b00 0%, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-20 -right-40 w-[500px] h-[500px] rounded-full opacity-15 blur-[120px]"
          style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-5 blur-[160px]"
          style={{ background: "radial-gradient(circle, #e91e8c 0%, transparent 70%)" }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] mb-8 animate-fade-in">
              <div className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse" />
              <span className="text-xs text-white/50 uppercase tracking-widest font-medium">
                AI Receptionist for HVAC Companies
              </span>
            </div>

            {/* Headline */}
            <h1
              className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight mb-6 animate-fade-in-up"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Stop losing customers from{" "}
              <span
                className="gradient-text"
                style={{
                  background: "linear-gradient(135deg, #ff6b00, #e91e8c, #7c3aed)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                missed calls.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-white/50 leading-relaxed mb-10 max-w-xl animate-fade-in-up delay-100">
              Our AI receptionist answers every call, captures leads, qualifies customers, and books
              appointments automatically — 24/7.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-12 animate-fade-in-up delay-200">
              <Link
                href="#demo"
                id="hero-watch-demo"
                className="flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white rounded-xl bg-white/[0.06] border border-white/10 hover:bg-white/[0.10] hover:border-white/20 transition-all duration-200"
              >
                <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                  <Play size={10} fill="white" className="ml-0.5" />
                </div>
                Watch Demo
              </Link>
              <Link
                href="#pricing"
                id="hero-free-trial"
                className="flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white rounded-xl transition-all duration-200 shadow-[0_0_30px_rgba(233,30,140,0.25)] hover:shadow-[0_0_50px_rgba(233,30,140,0.4)]"
                style={{
                  background: "linear-gradient(135deg, #e91e8c, #7c3aed)",
                }}
              >
                Start Free 24-Hour Trial
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Mini stats */}
            <div className="flex flex-wrap gap-6 animate-fade-in-up delay-300">
              {stats.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-white/40">
                  <Icon size={14} className="text-white/30" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Logo Card */}
          <div className="flex justify-center lg:justify-end animate-fade-in delay-200">
            <div
              className="relative w-[340px] h-[340px] lg:w-[420px] lg:h-[420px] rounded-3xl flex flex-col items-center justify-center animate-float"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,107,0,0.08) 0%, rgba(233,30,140,0.06) 40%, rgba(124,58,237,0.08) 100%)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(20px)",
                boxShadow:
                  "0 0 0 1px rgba(255,255,255,0.04), 0 40px 80px rgba(0,0,0,0.5), 0 0 80px rgba(233,30,140,0.1)",
              }}
            >
              {/* Glow ring */}
              <div
                className="absolute inset-0 rounded-3xl opacity-50"
                style={{
                  background:
                    "conic-gradient(from 0deg, #ff6b00, #e91e8c, #7c3aed, #00d4ff, #ff6b00)",
                  filter: "blur(40px)",
                  transform: "scale(1.1)",
                  zIndex: -1,
                }}
              />

              {/* Large S logo */}
              <div className="w-48 h-48 lg:w-56 lg:h-56 mb-6">
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
                  <defs>
                    <linearGradient id="heroLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff6b00" />
                      <stop offset="25%" stopColor="#e91e8c" />
                      <stop offset="55%" stopColor="#7c3aed" />
                      <stop offset="80%" stopColor="#2563eb" />
                      <stop offset="100%" stopColor="#00d4ff" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <path
                    d="M50 10 C30 10, 15 25, 15 42 C15 58, 28 68, 42 65 C55 62, 62 52, 58 40 C54 28, 42 24, 50 15 C58 6, 75 10, 80 25 C85 40, 75 55, 58 58 C42 61, 25 55, 20 70 C15 85, 30 95, 50 95 C70 95, 85 80, 85 65"
                    fill="none"
                    stroke="url(#heroLogoGrad)"
                    strokeWidth="9"
                    strokeLinecap="round"
                    filter="url(#glow)"
                  />
                </svg>
              </div>

              <p
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Smooth Operations
              </p>
              <p className="text-xs text-white/40 uppercase tracking-widest mt-1">
                AI Automation for Service Businesses
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
