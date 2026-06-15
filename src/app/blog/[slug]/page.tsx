import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react";
import { format } from "date-fns";
import { PortableText } from "@portabletext/react";

import { client } from "@/sanity/client";
import { sanityConfigured } from "@/sanity/env";
import { urlFor } from "@/sanity/image";
import { postBySlugQuery, allPostSlugsQuery, relatedPostsQuery } from "@/sanity/queries";
import type { Post } from "@/types";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlogCard from "@/components/blog/BlogCard";
import { components } from "@/components/blog/PortableTextComponents";

export const revalidate = 60;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  if (!sanityConfigured || !client) return [];
  const slugs = await client.fetch<{ slug: string }[]>(allPostSlugsQuery);
  return slugs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: Props, parent: ResolvingMetadata): Promise<Metadata> {
  if (!sanityConfigured || !client) return {};

  const params = await props.params;
  const post = await client.fetch<Post>(postBySlugQuery, { slug: params.slug });
  if (!post) return {};

  const previousImages = (await parent).openGraph?.images || [];
  const ogImage = post.featuredImage ? urlFor(post.featuredImage).width(1200).height(630).url() : undefined;

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      authors: post.author?.name ? [post.author.name] : [],
      images: ogImage ? [ogImage, ...previousImages] : previousImages,
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      images: ogImage ? [ogImage] : [],
    },
  };
}

export default async function BlogPostPage(props: Props) {
  if (!sanityConfigured || !client) notFound();

  const params = await props.params;
  const post = await client.fetch<Post>(postBySlugQuery, { slug: params.slug });
  if (!post) notFound();

  const relatedCategories = post.categories?.map((c) => c.slug) || [];
  const relatedPosts = await client.fetch<Post[]>(relatedPostsQuery, {
    slug: params.slug,
    categories: relatedCategories,
  });

  const date = post.publishedAt ? format(new Date(post.publishedAt), "MMMM d, yyyy") : "";
  const imageUrl = post.featuredImage ? urlFor(post.featuredImage).width(1200).height(630).url() : null;

  return (
    <div className="min-h-screen bg-[#06060a]">
      <Navbar />

      <main className="pb-24 pt-32">
        <article className="mx-auto max-w-4xl px-6">
          <Link
            href="/blog"
            className="group mb-12 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-white/60 transition-all hover:bg-white/[0.06] hover:text-white"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            Back to Blog
          </Link>

          <header className="mb-12">
            <div className="mb-6 flex flex-wrap gap-2">
              {post.categories?.map((cat) => (
                <span
                  key={cat._id}
                  className="rounded-full px-3 py-1 text-xs uppercase tracking-widest"
                  style={{
                    background: cat.color ? `${cat.color}15` : "rgba(255,255,255,0.05)",
                    border: `1px solid ${cat.color ? `${cat.color}30` : "rgba(255,255,255,0.08)"}`,
                    color: cat.color || "rgba(255,255,255,0.6)",
                  }}
                >
                  {cat.title}
                </span>
              ))}
            </div>

            <h1
              className="mb-6 text-4xl font-extrabold tracking-tight leading-tight text-white md:text-5xl lg:text-6xl"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-white/40">
              {post.author && (
                <div className="flex items-center gap-3">
                  {post.author.image && (
                    <div className="relative h-8 w-8 overflow-hidden rounded-full">
                      <Image
                        src={urlFor(post.author.image).width(100).height(100).url()}
                        alt={post.author.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <span className="font-medium text-white/80">{post.author.name}</span>
                </div>
              )}

              <div className="flex items-center gap-1.5">
                <Calendar size={14} />
                {date}
              </div>

              {post.readingTime && (
                <div className="flex items-center gap-1.5">
                  <Clock size={14} />
                  {post.readingTime} min read
                </div>
              )}
            </div>
          </header>

          {imageUrl && (
            <figure className="relative mb-16">
              <div className="glass-card relative aspect-[16/9] overflow-hidden rounded-3xl">
                <Image src={imageUrl} alt={post.title} fill className="object-cover" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06060a] to-transparent opacity-40" />
              </div>
              {post.featuredImage?.caption && (
                <figcaption className="mt-4 text-center text-sm text-white/40">
                  {post.featuredImage.caption}
                </figcaption>
              )}
            </figure>
          )}

          <div className="prose-smooth">
            {post.body ? <PortableText value={post.body} components={components} /> : <p>No content available.</p>}
          </div>

          <footer className="mt-16 flex items-center justify-between border-t border-white/[0.08] pt-8">
            <div className="flex flex-wrap gap-2">
              {post.tags?.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1 text-xs text-white/40"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <button className="flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white">
              <Share2 size={16} />
              Share
            </button>
          </footer>
        </article>
      </main>

      {relatedPosts.length > 0 && (
        <section className="border-t border-white/[0.05] bg-gradient-to-b from-transparent to-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="mb-10 text-3xl font-bold text-white" style={{ fontFamily: "var(--font-outfit)" }}>
              Related Articles
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost._id} post={relatedPost} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <div
            className="glass-card relative flex flex-col items-center justify-center overflow-hidden rounded-3xl p-10 md:p-14 text-center"
            style={{ border: "1px solid rgba(255,0,102,0.2)" }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(255,0,102,0.05)] via-[rgba(255,107,0,0.1)] to-[rgba(124,58,237,0.05)]" />
            <h3
              className="relative z-10 mb-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Automate your HVAC operations today.
            </h3>
            <p className="relative z-10 mx-auto mb-8 max-w-lg text-white/60 text-lg leading-relaxed text-balance">
              Stop losing leads to missed calls. Get a 24/7 AI receptionist that qualifies customers and books appointments.
            </p>
            <div className="relative z-10 flex w-full justify-center gap-4">
              <Link
                href="/#pricing"
                className="rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(255,0,102,0.3)] transition-all hover:shadow-[0_0_30px_rgba(255,0,102,0.5)]"
                style={{ background: "linear-gradient(135deg, #ff0066 0%, #ff6b00 100%)" }}
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
