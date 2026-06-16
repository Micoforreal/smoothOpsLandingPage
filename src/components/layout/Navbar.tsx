"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const CALENDLY_URL = "https://calendly.com/mjjames006/new-meeting-1";

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Demo", href: "/#demo" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#footer" },
];

function LogoSVG() {
  return (
    <img
      src="/logo.png"
      alt="Smooth Operations Logo"
      width={32}
      height={32}
      style={{
        width: 32,
        height: 32,
        objectFit: "contain",
      }}
    />
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        width: "100%",
        padding: "12px 0",
      }}
    >
      <div
        style={{
          margin: "0 auto",
          maxWidth: "1280px",
          padding: "0 32px",
        }}
      >
        <nav
          ref={menuRef}
          style={{
            height: "72px",
            width: "100%",
            display: "flex",
            alignItems: "center",
            position: "relative",
            borderRadius: "22px",
            border: "1px solid rgba(255,255,255,0.08)",
            background: scrolled
              ? "rgba(3,7,18,0.85)"
              : "rgba(255,255,255,0.03)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            boxShadow: scrolled
              ? "0 20px 60px rgba(0,0,0,0.5)"
              : "0 8px 32px rgba(0,0,0,0.3)",
            padding: "0 24px",
            transition: "background 300ms, box-shadow 300ms",
          }}
        >
          {/* Logo — far left */}
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            <LogoSVG />
            <span
              style={{
                fontSize: "15px",
                fontWeight: 600,
                color: "#fff",
                letterSpacing: "-0.01em",
              }}
            >
              Smooth Operations
            </span>
          </Link>

          {/* Nav links — perfectly centered (absolute) */}
          <ul
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
            className="hidden-mobile"
          >
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  style={{
                    display: "block",
                    padding: "6px 14px",
                    borderRadius: "10px",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.65)",
                    textDecoration: "none",
                    transition: "color 200ms, background 200ms",
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = "#fff";
                    (e.target as HTMLElement).style.background = "rgba(255,255,255,0.06)";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = "rgba(255,255,255,0.65)";
                    (e.target as HTMLElement).style.background = "transparent";
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              flexShrink: 0,
            }}
          >
            {/* Watch Demo text link */}
            <Link
              href="#demo"
              style={{
                fontSize: "14px",
                fontWeight: 500,
                color: "rgba(255,255,255,0.55)",
                textDecoration: "none",
                transition: "color 200ms",
                whiteSpace: "nowrap",
              }}
              className="hidden-mobile"
            >
              Watch Demo
            </Link>

            {/* Book a Demo CTA */}
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-book-demo"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "9px 18px",
                borderRadius: "14px",
                border: "1px solid rgba(255,0,102,0.65)",
                background:
                  "linear-gradient(135deg, rgba(255,0,102,0.12), rgba(255,107,0,0.12))",
                fontSize: "13px",
                fontWeight: 600,
                color: "#fff",
                textDecoration: "none",
                whiteSpace: "nowrap",
                boxShadow: "0 0 20px rgba(255,0,102,0.08)",
                transition: "border-color 200ms, box-shadow 200ms",
              }}
            >
              Book a Demo
            </a>

            {/* Mobile toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              style={{
                display: "none",
                padding: "8px",
                borderRadius: "10px",
                border: "none",
                background: "transparent",
                color: "rgba(255,255,255,0.65)",
                cursor: "pointer",
              }}
              aria-label="Toggle mobile menu"
              className="show-mobile"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div
            style={{
              marginTop: "8px",
              borderRadius: "18px",
              border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(3,7,18,0.95)",
              backdropFilter: "blur(20px)",
              padding: "16px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            }}
          >
            <ul style={{ listStyle: "none", margin: 0, padding: 0, marginBottom: "12px" }}>
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      display: "block",
                      padding: "12px 16px",
                      borderRadius: "12px",
                      fontSize: "14px",
                      fontWeight: 500,
                      color: "rgba(255,255,255,0.65)",
                      textDecoration: "none",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              style={{
                display: "block",
                width: "100%",
                padding: "12px",
                borderRadius: "12px",
                border: "1px solid rgba(255,0,102,0.55)",
                background: "linear-gradient(135deg, rgba(255,0,102,0.12), rgba(255,107,0,0.12))",
                textAlign: "center",
                fontSize: "14px",
                fontWeight: 600,
                color: "#fff",
                textDecoration: "none",
              }}
            >
              Book a Demo
            </a>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
