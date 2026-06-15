import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Post } from "@/types";
import { urlFor } from "@/sanity/image";
import { format } from "date-fns";

interface BlogCardProps {
  post: Post;
  featured?: boolean;
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  const imageUrl = post.featuredImage
    ? urlFor(post.featuredImage).width(featured ? 1200 : 600).height(featured ? 630 : 360).url()
    : null;

  const date = post.publishedAt ? format(new Date(post.publishedAt), "MMM d, yyyy") : "";

  if (featured) {
    return (
      <Link href={`/blog/${post.slug}`} className="group block">
        <article
          className="relative rounded-3xl overflow-hidden glass-card transition-all duration-300 hover:-translate-y-1"
          style={{
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
          }}
        >
          <div className="grid md:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[360px] overflow-hidden bg-white/[0.03]">
              {imageUrl ? (
                <Image src={imageUrl} alt={post.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              ) : (
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(135deg, rgba(255,0,102,0.1), rgba(255,107,0,0.1), rgba(124,58,237,0.1))" }}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#06060a]/80" />
            </div>

            {/* Content */}
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-5 flex-wrap">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-widest bg-[#ff0066]/10 border border-[#ff0066]/25 text-[#ff0066]">
                  Featured
                </span>
                {post.categories?.slice(0, 1).map((cat) => (
                  <span
                    key={cat._id}
                    className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-widest text-white/40"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                  >
                    {cat.title}
                  </span>
                ))}
              </div>

              <h2
                className="text-2xl md:text-3xl font-bold text-white mb-4 leading-snug group-hover:text-white/90 transition-colors"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                {post.title}
              </h2>

              {post.excerpt && (
                <p className="text-white/45 leading-relaxed mb-6 line-clamp-3">{post.excerpt}</p>
              )}

              <div className="flex items-center gap-4 text-xs text-white/30 mb-6">
                <span className="flex items-center gap-1.5">
                  <Calendar size={12} />
                  {date}
                </span>
                {post.readingTime && (
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} />
                    {post.readingTime} min read
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 text-sm font-medium text-white/50 group-hover:text-white transition-colors">
                Read Article
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <article
        className="h-full rounded-2xl overflow-hidden glass-card glass-card-hover flex flex-col"
        style={{ border: "1px solid rgba(255,255,255,0.06)" }}
      >
        {/* Image */}
        <div className="relative aspect-[16/9] overflow-hidden bg-white/[0.02]">
          {imageUrl ? (
            <Image src={imageUrl} alt={post.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, rgba(255,0,102,0.06), rgba(255,107,0,0.06), rgba(124,58,237,0.06))" }}
            />
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-4">
            {post.categories?.slice(0, 2).map((cat) => (
              <span
                key={cat._id}
                className="px-2 py-0.5 rounded-full text-[10px] uppercase tracking-widest text-white/40"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                {cat.title}
              </span>
            ))}
          </div>

          <h3
            className="text-lg font-semibold text-white mb-3 leading-snug group-hover:text-white/90 transition-colors line-clamp-2"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            {post.title}
          </h3>

          {post.excerpt && (
            <p className="text-sm text-white/40 leading-relaxed mb-5 flex-1 line-clamp-3">{post.excerpt}</p>
          )}

          <div className="flex items-center justify-between text-xs text-white/25 mt-auto pt-4 border-t border-white/[0.05]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Calendar size={11} />
                {date}
              </span>
              {post.readingTime && (
                <span className="flex items-center gap-1">
                  <Clock size={11} />
                  {post.readingTime}m
                </span>
              )}
            </div>
            <ArrowRight size={13} className="text-white/20 transition-transform group-hover:translate-x-1 group-hover:text-white/40" />
          </div>
        </div>
      </article>
    </Link>
  );
}
