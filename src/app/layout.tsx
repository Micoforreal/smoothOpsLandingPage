import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://smoothoperations.ai"),
  title: {
    default: "Smooth Operations | AI Receptionist for HVAC Companies",
    template: "%s | Smooth Operations",
  },
  description:
    "Stop losing customers from missed calls. Our AI receptionist answers every call 24/7, captures leads, qualifies customers, and books appointments automatically.",
  keywords: [
    "AI receptionist",
    "HVAC automation",
    "call answering service",
    "lead capture",
    "appointment booking",
    "business automation",
    "missed calls",
  ],
  authors: [{ name: "Smooth Operations" }],
  creator: "Smooth Operations",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://smoothoperations.ai",
    siteName: "Smooth Operations",
    title: "Smooth Operations | AI Receptionist for HVAC Companies",
    description:
      "Stop losing customers from missed calls. Our AI receptionist answers every call 24/7, captures leads, qualifies customers, and books appointments automatically.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Smooth Operations - AI Receptionist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Smooth Operations | AI Receptionist for HVAC Companies",
    description: "Stop losing customers from missed calls.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
