"use client";

import Image from "next/image";
import { urlFor } from "@/sanity/image";
import { PortableTextComponents } from "@portabletext/react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/cjs/styles/prism";

export const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref) return null;
      return (
        <figure className="my-10 relative">
          <div className="relative rounded-2xl overflow-hidden glass-card">
            <Image
              src={urlFor(value).url()}
              alt={value.alt || " " }
              width={1200}
              height={800}
              className="w-full h-auto object-cover"
            />
          </div>
          {value.caption && (
            <figcaption className="text-center text-sm text-white/40 mt-3">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    code: ({ value }) => {
      if (!value || !value.code) return null;
      return (
        <div className="my-8 rounded-xl overflow-hidden glass-card">
          <div className="px-4 py-2 border-b border-white/[0.08] bg-white/[0.02] flex items-center justify-between">
            <span className="text-xs font-mono text-white/50">{value.language || "code"}</span>
          </div>
          <SyntaxHighlighter
            language={value.language || "typescript"}
            style={vscDarkPlus}
            customStyle={{
              margin: 0,
              padding: "1.5rem",
              background: "transparent",
            }}
          >
            {value.code}
          </SyntaxHighlighter>
        </div>
      );
    },
    callout: ({ value }) => {
      if (!value || !value.text) return null;
      const typeColors = {
        info: { border: "#00d4ff", bg: "rgba(0, 212, 255, 0.1)" },
        warning: { border: "#ff6b00", bg: "rgba(255, 107, 0, 0.1)" },
        tip: { border: "#7c3aed", bg: "rgba(124, 58, 237, 0.1)" },
        success: { border: "#2563eb", bg: "rgba(37, 99, 235, 0.1)" },
      };
      const typeStr = value.type as keyof typeof typeColors;
      const colors = typeColors[typeStr] || typeColors.info;

      return (
        <div
          className="my-8 p-6 rounded-xl border"
          style={{ backgroundColor: colors.bg, borderColor: `${colors.border}40` }}
        >
          <div className="flex items-start gap-4">
            <div className="flex-1 text-white/80">{value.text}</div>
          </div>
        </div>
      );
    },
  },
  block: {
    h1: ({ children }) => <h1 className="text-4xl font-bold mt-12 mb-6" style={{ fontFamily: "var(--font-outfit)" }}>{children}</h1>,
    h2: ({ children }) => <h2 className="text-3xl font-bold mt-12 mb-6" style={{ fontFamily: "var(--font-outfit)" }}>{children}</h2>,
    h3: ({ children }) => <h3 className="text-2xl font-bold mt-8 mb-4" style={{ fontFamily: "var(--font-outfit)" }}>{children}</h3>,
    h4: ({ children }) => <h4 className="text-xl font-bold mt-8 mb-4" style={{ fontFamily: "var(--font-outfit)" }}>{children}</h4>,
    normal: ({ children }) => <p className="mb-6 text-white/70 leading-relaxed text-lg">{children}</p>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-[#e91e8c] pl-6 my-8 italic text-white/60 text-xl">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc list-inside mb-6 text-white/70 space-y-2">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal list-inside mb-6 text-white/70 space-y-2">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    link: ({ children, value }) => {
      const rel = !value.href.startsWith("/") ? "noreferrer noopener" : undefined;
      return (
        <a href={value.href} rel={rel} className="text-[#00d4ff] hover:underline">
          {children}
        </a>
      );
    },
    strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
  },
};
