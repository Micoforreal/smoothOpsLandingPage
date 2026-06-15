"use client";
import { useState } from "react";
import { Play } from "lucide-react";

export default function Demo() {
  const [playing, setPlaying] = useState(false);

  // Replace this URL with your actual demo video
  const VIDEO_URL = "";
  const THUMBNAIL_URL = "";
  const YOUTUBE_EMBED = ""; // e.g. "https://www.youtube.com/embed/YOUR_VIDEO_ID"

  return (
    <section id="demo" className="py-28 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(124,58,237,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Left copy — 2/5 */}
          <div className="lg:col-span-2">
            <p className="text-xs text-white/30 uppercase tracking-[0.25em] mb-4">See It In Action</p>
            <h2
              className="text-4xl font-bold text-white mb-5"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Watch the{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #ff6b00, #e91e8c)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                demo.
              </span>
            </h2>
            <p className="text-white/40 leading-relaxed mb-8">
              See how our AI receptionist handles calls, qualifies leads, and books appointments in
              real time.
            </p>
            <button
              onClick={() => setPlaying(true)}
              id="demo-watch-btn"
              className="flex items-center gap-2.5 px-5 py-3 text-sm font-semibold text-white rounded-xl border border-white/10 bg-white/[0.05] hover:bg-white/[0.09] transition-all"
            >
              <Play size={14} fill="white" />
              Watch Demo
            </button>
          </div>

          {/* Right: Video container — 3/5 */}
          <div className="lg:col-span-3">
            <div
              className="relative rounded-2xl overflow-hidden aspect-video glass-card"
              style={{
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow:
                  "0 0 0 1px rgba(255,255,255,0.03), 0 40px 80px rgba(0,0,0,0.5), 0 0 60px rgba(124,58,237,0.1)",
              }}
            >
              {/* If YouTube/Vimeo embed URL provided and user clicked play */}
              {playing && YOUTUBE_EMBED ? (
                <iframe
                  src={`${YOUTUBE_EMBED}?autoplay=1`}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title="Smooth Operations Demo"
                />
              ) : playing && VIDEO_URL ? (
                <video
                  src={VIDEO_URL}
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  controls
                  poster={THUMBNAIL_URL || undefined}
                />
              ) : (
                /* Placeholder / Thumbnail state */
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer group"
                  onClick={() => setPlaying(true)}
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,107,0,0.05) 0%, rgba(233,30,140,0.08) 50%, rgba(124,58,237,0.05) 100%)",
                  }}
                >
                  {THUMBNAIL_URL && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={THUMBNAIL_URL}
                      alt="Demo thumbnail"
                      className="absolute inset-0 w-full h-full object-cover opacity-40"
                    />
                  )}

                  {/* Play button */}
                  <div
                    className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 animate-pulse-glow"
                    style={{
                      background: "rgba(233,30,140,0.15)",
                      border: "1px solid rgba(233,30,140,0.4)",
                      boxShadow: "0 0 40px rgba(233,30,140,0.2)",
                    }}
                  >
                    <Play size={28} fill="white" className="text-white ml-1.5" />
                  </div>
                  <p className="relative z-10 mt-4 text-sm text-white/40">
                    Click to watch the demo
                  </p>

                  {/* Corner labels for future use */}
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] bg-white/[0.06] border border-white/10 text-white/40 uppercase tracking-widest">
                      Demo Video
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Caption */}
            <p className="text-center text-xs text-white/20 mt-4">
              Real call. Real AI. Real results. — Upload your demo video to replace this placeholder.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
