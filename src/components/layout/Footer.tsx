import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CALENDLY_URL = "https://calendly.com/mjjames006/new-meeting-1";

const footerGroups = [
  {
    title: "Links",
    items: [
      { label: "Features", href: "/#features" },
      { label: "How It Works", href: "/#how-it-works" },
      { label: "Pricing", href: "/#pricing" },
      { label: "FAQ", href: "/#footer" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About Us", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
] as const;

function LogoMark() {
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

export default function Footer() {
  return (
    <footer
      id="footer"
      style={{
        margin: "0 auto",
        maxWidth: "1280px",
        padding: "0 32px 40px",
      }}
    >
      <div
        style={{
          borderRadius: "24px",
          border: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          padding: "40px 40px 32px",
        }}
      >
        {/* 4-column grid */}
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
            gap: "40px",
            marginBottom: "32px",
          }}
        >
          {/* Column 1: Logo + company info */}
          <div>
            <Link
              href="/"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                textDecoration: "none",
                marginBottom: "16px",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.10)",
                  background: "rgba(255,255,255,0.04)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <LogoMark />
              </div>
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#fff",
                }}
              >
                Smooth Operations
              </span>
            </Link>
            <p
              style={{
                fontSize: "13px",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.45)",
                maxWidth: "240px",
              }}
            >
              AI automation for service businesses.
              <br />
              Built to help you grow.
            </p>
            <div style={{ marginTop: "24px" }}>
              <p
                style={{
                  fontSize: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "0.28em",
                  color: "rgba(255,255,255,0.25)",
                  marginBottom: "8px",
                }}
              >
                Let&apos;s Talk
              </p>
              <p
                style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.45)",
                  marginBottom: "12px",
                }}
              >
                Have questions? We&apos;re here to help.
              </p>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 14px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.10)",
                  background: "rgba(255,255,255,0.04)",
                  fontSize: "13px",
                  fontWeight: 500,
                  color: "#fff",
                  textDecoration: "none",
                }}
              >
                Book a Demo
              </a>
            </div>
          </div>

          {/* Columns 2 & 3: Links + Company */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <p
                style={{
                  fontSize: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "0.28em",
                  color: "rgba(255,255,255,0.25)",
                  marginBottom: "16px",
                }}
              >
                {group.title}
              </p>
              <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {group.items.map((item) => (
                  <li key={item.label} style={{ marginBottom: "10px" }}>
                    <Link
                      href={item.href}
                      style={{
                        fontSize: "13px",
                        color: "rgba(255,255,255,0.50)",
                        textDecoration: "none",
                        transition: "color 200ms",
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 4: CTA */}
          <div>
            <p
              style={{
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: "0.28em",
                color: "rgba(255,255,255,0.25)",
                marginBottom: "16px",
              }}
            >
              Get Started
            </p>
            <p
              style={{
                fontSize: "13px",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.45)",
                marginBottom: "20px",
              }}
            >
              Ready to stop losing calls? Start your free 24-hour trial today.
            </p>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 18px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #ff0066 0%, #ff6b00 100%)",
                fontSize: "13px",
                fontWeight: 600,
                color: "#fff",
                textDecoration: "none",
                boxShadow: "0 0 30px rgba(255,0,102,0.2)",
              }}
            >
              Book a Demo
              <ArrowRight size={13} />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "20px",
            textAlign: "center",
            fontSize: "13px",
            color: "rgba(255,255,255,0.30)",
          }}
        >
          &copy; {new Date().getFullYear()} Smooth Operations. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
