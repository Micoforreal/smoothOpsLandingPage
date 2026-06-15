"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CalendarCheck,
  MessageCircle,
  Phone,
  PhoneIncoming,
  Play,
  Send,
  TrendingUp,
  User,
} from "lucide-react";

/* ─── Data ──────────────────────────────────────────────────────────────── */

const heroStats = [
  { icon: Phone, label: "24/7 Call Answering" },
  { icon: User, label: "Lead Qualification" },
  { icon: Calendar, label: "Appointment Booking" },
];

const trustItems = [
  { icon: Phone, label: "Never miss a call" },
  { icon: User, label: "Capture more leads" },
  { icon: Calendar, label: "Book more jobs" },
  { icon: TrendingUp, label: "Grow your business" },
];

const steps = [
  {
    number: "01",
    title: "We Answer",
    description: "Our AI receptionist answers every call 24/7.",
    icon: PhoneIncoming,
    accent: "#42a5ff",
  },
  {
    number: "02",
    title: "Qualify & Capture",
    description: "We qualify the caller and capture their information.",
    icon: MessageCircle,
    accent: "#cc78ff",
  },
  {
    number: "03",
    title: "Book or Route",
    description: "We book appointments or route to the right person.",
    icon: CalendarCheck,
    accent: "#ffb020",
  },
  {
    number: "04",
    title: "Follow Up",
    description: "We follow up via text so you close more jobs.",
    icon: Send,
    accent: "#42dca3",
  },
] as const;

const pricing = [
  {
    label: "Setup Fee",
    price: "$500",
    period: "One-time setup",
    gradientPrice: false,
    trial: false,
  },
  {
    label: "Monthly",
    price: "$250",
    period: "Per month",
    gradientPrice: false,
    trial: false,
  },
  {
    label: "Try It Risk-Free",
    price: "24 Hours",
    period: "Free Trial",
    gradientPrice: true,
    trial: true,
  },
] as const;

/* ─── Logo SVG ───────────────────────────────────────────────────────────── */

function LogoMark({ size = 220 }: { size?: number }) {
  return (
    <img
      src="/logo.png"
      alt="Smooth Operations Logo"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        filter: "drop-shadow(0 0 40px rgba(255,107,0,0.35)) drop-shadow(0 0 80px rgba(233,30,140,0.25))",
      }}
    />
  );
}

/* ─── Main ───────────────────────────────────────────────────────────────── */

export default function LandingPage() {
  return (
    <main
      style={{
        position: "relative",
        zIndex: 1,
        margin: "0 auto",
        width: "100%",
        maxWidth: "1280px",
        padding: "0 32px 80px",
      }}
    >
      {/* ══════════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════════ */}
      <section
        id="hero"
        style={{
          display: "grid",
          gridTemplateColumns: "52% 48%",
          minHeight: "700px",
          alignItems: "center",
          gap: "0",
          paddingTop: "40px",
          paddingBottom: "64px",
        }}
      >
        {/* LEFT COLUMN */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingRight: "48px",
          }}
        >
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.10)",
              background: "rgba(255,255,255,0.04)",
              marginBottom: "28px",
              width: "fit-content",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "9999px",
                background: "#00d4ff",
                boxShadow: "0 0 8px #00d4ff",
                animation: "pulse 2s cubic-bezier(0.4,0,0.6,1) infinite",
              }}
            />
            <span
              style={{
                fontSize: "11px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.22em",
                color: "rgba(255,255,255,0.55)",
              }}
            >
              AI Receptionist for HVAC Companies
            </span>
          </div>

          {/* Headline */}
          <h1
            style={{
              fontSize: "72px",
              lineHeight: 1.05,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#ffffff",
              maxWidth: "600px",
              marginBottom: "24px",
            }}
          >
            <span style={{ display: "block" }}>Stop losing</span>
            <span style={{ display: "block" }}>customers from</span>
            <span style={{ display: "block" }}>
              <span
                style={{
                  background: "linear-gradient(135deg, #ff0066 0%, #ff6b00 25%, #7c3aed 50%, #2563eb 75%, #00d4ff 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                missed calls.
              </span>
            </span>
          </h1>

          {/* Description */}
          <p
            style={{
              fontSize: "17px",
              lineHeight: 1.75,
              color: "rgba(255,255,255,0.55)",
              maxWidth: "480px",
              marginBottom: "36px",
            }}
          >
            Our AI receptionist answers every call, qualifies leads, and books
            appointments. 24/7.
          </p>

          {/* CTA Buttons */}
          <div
            style={{
              display: "flex",
              gap: "16px",
              marginBottom: "32px",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="#demo"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                width: "220px",
                height: "60px",
                borderRadius: "14px",
                justifyContent: "center",
                fontSize: "14px",
                fontWeight: 600,
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.05)",
                transition: "background 200ms, border-color 200ms",
                textDecoration: "none",
              }}
            >
              <Play size={13} fill="white" />
              Watch Demo
            </Link>
            <Link
              href="#pricing"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                width: "220px",
                height: "60px",
                borderRadius: "14px",
                justifyContent: "center",
                fontSize: "14px",
                fontWeight: 600,
                color: "#fff",
                background: "linear-gradient(135deg, #ff0066 0%, #ff6b00 100%)",
                boxShadow: "0 0 40px rgba(255,0,102,0.3)",
                transition: "box-shadow 200ms, transform 200ms",
                textDecoration: "none",
              }}
            >
              Start Free 24-Hour Trial
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* Feature row */}
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            {heroStats.map(({ icon: Icon, label }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.55)",
                }}
              >
                <Icon size={14} style={{ color: "rgba(255,255,255,0.35)" }} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN — Hero Card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Multi-layer glow container */}
          <div style={{ position: "relative" }}>
            {/* Glow layers */}
            <div
              style={{
                position: "absolute",
                inset: "-40px",
                borderRadius: "50%",
                background: "radial-gradient(ellipse, rgba(233,30,140,0.35) 0%, transparent 65%)",
                filter: "blur(40px)",
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: "-40px",
                borderRadius: "50%",
                background: "radial-gradient(ellipse at 30% 30%, rgba(255,107,0,0.25) 0%, transparent 55%)",
                filter: "blur(50px)",
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: "-40px",
                borderRadius: "50%",
                background: "radial-gradient(ellipse at 70% 70%, rgba(0,212,255,0.2) 0%, transparent 55%)",
                filter: "blur(50px)",
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: "-40px",
                borderRadius: "50%",
                background: "radial-gradient(ellipse at 80% 20%, rgba(124,58,237,0.3) 0%, transparent 50%)",
                filter: "blur(40px)",
                zIndex: 0,
              }}
            />

            {/* The Card */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                width: "520px",
                height: "520px",
                borderRadius: "24px",
                border: "1px solid rgba(255,255,255,0.10)",
                background:
                  "radial-gradient(circle at 50% 20%, rgba(255,255,255,0.08), transparent 55%), linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                boxShadow:
                  "0 0 0 1px rgba(255,255,255,0.05), 0 40px 100px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.12)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: "40px",
              }}
            >
              {/* Animated conic border ring */}
              <div
                style={{
                  position: "absolute",
                  inset: "-1px",
                  borderRadius: "25px",
                  padding: "1px",
                  background:
                    "conic-gradient(from 180deg, #ff0066, #ff6b00, #ffcc00, #00ff88, #00d4ff, #2563eb, #7c3aed, #ff0066)",
                  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                  opacity: 0.6,
                  pointerEvents: "none",
                }}
              />

              <LogoMark size={220} />

              <p
                style={{
                  marginTop: "24px",
                  fontSize: "28px",
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "-0.01em",
                }}
              >
                Smooth Operations
              </p>
              <p
                style={{
                  marginTop: "8px",
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "0.28em",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                AI Automation for Service Businesses
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          TRUST BAR
      ══════════════════════════════════════════════════════════ */}
      <section id="features" style={{ marginTop: "0", marginBottom: "64px" }}>
        <div
          style={{
            height: "120px",
            width: "100%",
            borderRadius: "18px",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.03)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            padding: "0 40px",
          }}
        >
          {trustItems.map(({ icon: Icon, label }) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "14px",
                color: "rgba(255,255,255,0.60)",
                fontWeight: 500,
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  border: "1px solid rgba(255,255,255,0.10)",
                  background: "rgba(255,255,255,0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon size={16} style={{ color: "rgba(255,255,255,0.55)" }} />
              </div>
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════════════════════════ */}
      <section id="how-it-works" style={{ marginBottom: "64px" }}>
        <p
          style={{
            textAlign: "center",
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.28em",
            color: "rgba(255,255,255,0.30)",
            marginBottom: "36px",
          }}
        >
          How It Works
        </p>

        {/* 4-column row with inline arrows — flexbox so arrows sit between cards */}
        <div
          style={{
            display: "flex",
            alignItems: "stretch",
            gap: "0",
          }}
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                style={{
                  display: "flex",
                  alignItems: "center",
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <article
                  style={{
                    flex: 1,
                    minHeight: "240px",
                    borderRadius: "18px",
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(255,255,255,0.03)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    padding: "28px 16px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    position: "relative",
                  }}
                >
                  {/* Step number badge */}
                  <span
                    style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      fontSize: "10px",
                      fontWeight: 700,
                      color: "rgba(255,255,255,0.35)",
                      fontFamily: "monospace",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {step.number}
                  </span>

                  {/* Icon */}
                  <div
                    style={{
                      width: "68px",
                      height: "68px",
                      borderRadius: "16px",
                      border: `1px solid ${step.accent}40`,
                      background: `${step.accent}14`,
                      boxShadow: `0 0 28px ${step.accent}1f`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "18px",
                      marginTop: "18px",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={24} style={{ color: step.accent }} />
                  </div>

                  <h3
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#fff",
                      marginBottom: "8px",
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "12px",
                      lineHeight: 1.65,
                      color: "rgba(255,255,255,0.45)",
                    }}
                  >
                    {step.description}
                  </p>
                </article>

                {/* Arrow connector between cards */}
                {index < steps.length - 1 && (
                  <div
                    style={{
                      width: "32px",
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "rgba(255,255,255,0.20)",
                    }}
                  >
                    <ArrowRight size={16} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          DEMO
      ══════════════════════════════════════════════════════════ */}
      <section
        id="demo"
        style={{
          marginBottom: "64px",
          display: "grid",
          gridTemplateColumns: "35% 65%",
          gap: "40px",
          minHeight: "400px",
          alignItems: "center",
          borderRadius: "24px",
          border: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          padding: "40px",
        }}
      >
        {/* Left copy */}
        <div>
          <p
            style={{
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.28em",
              color: "rgba(255,255,255,0.30)",
              marginBottom: "16px",
            }}
          >
            See It In Action
          </p>
          <h2
            style={{
              fontSize: "36px",
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.15,
              marginBottom: "16px",
            }}
          >
            Watch the{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #ff0066, #ff6b00)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              demo.
            </span>
          </h2>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.75,
              color: "rgba(255,255,255,0.45)",
              marginBottom: "28px",
            }}
          >
            See how the receptionist handles calls, qualifies leads, and books
            appointments in real time. Replace the placeholder with your own
            demo video whenever you&apos;re ready.
          </p>
          <Link
            href="#pricing"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 18px",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.10)",
              background: "rgba(255,255,255,0.05)",
              fontSize: "13px",
              fontWeight: 600,
              color: "#fff",
              textDecoration: "none",
            }}
          >
            <Play size={13} fill="white" />
            Watch Demo
          </Link>
        </div>

        {/* Right: Video container — dominates section */}
        <div
          style={{
            minHeight: "320px",
            borderRadius: "18px",
            border: "1px solid rgba(255,255,255,0.08)",
            background:
              "radial-gradient(circle at 50% 50%, rgba(92,101,255,0.12), transparent 55%), linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))",
            boxShadow: "0 0 60px rgba(124,58,237,0.10), 0 40px 80px rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "9999px",
              border: "1px solid rgba(233,30,140,0.4)",
              background: "rgba(233,30,140,0.12)",
              boxShadow: "0 0 40px rgba(233,30,140,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <Play size={28} fill="white" style={{ marginLeft: "4px" }} />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          PRICING
      ══════════════════════════════════════════════════════════ */}
      <section id="pricing" style={{ marginBottom: "64px" }}>
        <p
          style={{
            textAlign: "center",
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.28em",
            color: "rgba(255,255,255,0.30)",
            marginBottom: "24px",
          }}
        >
          Simple, Transparent Pricing
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px",
          }}
        >
          {pricing.map((tier) => (
            <article
              key={tier.label}
              style={{
                height: "220px",
                borderRadius: "18px",
                border: tier.trial
                  ? "1px solid rgba(0,212,255,0.25)"
                  : "1px solid rgba(255,255,255,0.08)",
                background: tier.trial
                  ? "rgba(0,212,255,0.04)"
                  : "rgba(255,255,255,0.03)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                boxShadow: tier.trial
                  ? "0 0 60px rgba(0,212,255,0.12), 0 0 100px rgba(124,58,237,0.12), 0 20px 40px rgba(0,0,0,0.4)"
                  : "0 20px 40px rgba(0,0,0,0.3)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: "28px",
              }}
            >
              <p
                style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.55)",
                  marginBottom: "12px",
                  fontWeight: 500,
                }}
              >
                {tier.label}
              </p>
              <div
                style={{
                  fontSize: "52px",
                  fontWeight: 700,
                  lineHeight: 1,
                  marginBottom: "10px",
                  ...(tier.gradientPrice
                    ? {
                        background: "linear-gradient(135deg, #00d4ff 0%, #00ff88 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }
                    : { color: "#fff" }),
                }}
              >
                {tier.price}
              </div>
              <p
                style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.40)",
                }}
              >
                {tier.period}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          FINAL CTA — horizontal panel
      ══════════════════════════════════════════════════════════ */}
      <section style={{ marginBottom: "0" }}>
        <div
          style={{
            height: "140px",
            borderRadius: "24px",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.03)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            padding: "0 48px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "32px",
          }}
        >
          {/* Left: headline */}
          <div>
            <h2
              style={{
                fontSize: "22px",
                fontWeight: 700,
                color: "#fff",
                lineHeight: 1.3,
                marginBottom: "6px",
              }}
            >
              Ready to stop losing calls and start booking more jobs?
            </h2>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)" }}>
              Get started with your free 24-hour trial.
            </p>
          </div>

          {/* Right: CTA button */}
          <Link
            href="#pricing"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "0 28px",
              height: "52px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #ff0066 0%, #ff6b00 100%)",
              boxShadow: "0 0 40px rgba(255,0,102,0.3)",
              fontSize: "14px",
              fontWeight: 600,
              color: "#fff",
              whiteSpace: "nowrap",
              flexShrink: 0,
              textDecoration: "none",
            }}
          >
            Start Free Trial
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
