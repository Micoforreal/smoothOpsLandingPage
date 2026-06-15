import type { Metadata } from "next";
import { client } from "@/sanity/client";
import { sanityConfigured } from "@/sanity/env";
import { allPostsQuery, featuredPostQuery, allCategoriesQuery } from "@/sanity/queries";
import type { Post, Category } from "@/types";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlogClient from "@/components/blog/BlogClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog | Smooth Operations",
  description:
    "Insights on HVAC business automation, AI tools, lead generation, and growing your service business. Smooth Operations Media.",
  openGraph: {
    title: "Smooth Operations Blog",
    description: "Insights on HVAC business automation, AI tools, and growing your service business.",
    type: "website",
  },
};

async function getPosts(): Promise<Post[]> {
  if (!sanityConfigured || !client) return [];
  try {
    return await client.fetch(allPostsQuery);
  } catch {
    return [];
  }
}

async function getFeaturedPost(): Promise<Post | null> {
  if (!sanityConfigured || !client) return null;
  try {
    return await client.fetch(featuredPostQuery);
  } catch {
    return null;
  }
}

async function getCategories(): Promise<Category[]> {
  if (!sanityConfigured || !client) return [];
  try {
    return await client.fetch(allCategoriesQuery);
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const [posts, featuredPost, categories] = await Promise.all([
    getPosts(),
    getFeaturedPost(),
    getCategories(),
  ]);

  return (
    <div className="min-h-screen bg-[#06060a]">
      <Navbar />
      <main className="pt-32 pb-40 ">
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full opacity-10 blur-[120px]"
            style={{ background: "radial-gradient(circle, #ff0066 0%, transparent 70%)" }}
          />
          <div
            className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full opacity-8 blur-[100px]"
            style={{ background: "radial-gradient(circle, #00d4ff 0%, transparent 70%)" }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-white/30">
              Smooth Operations Media
            </p>
            <h1
              className="mb-6 text-5xl font-extrabold tracking-tight text-white md:text-6xl lg:text-7xl lg:leading-tight"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Insights for
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #ff0066 0%, #ff6b00 30%, #7c3aed 70%, #00d4ff 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                service businesses.
              </span>
            </h1>
            <div className="mx-auto  flex justify-center py-10">

            <p className="mx-auto max-w-xl text-lg text-white/50 leading-relaxed text-center text-balance">
              Practical guides on HVAC automation, AI tools, lead generation, and growing your service business.
            </p>
            </div>
          </div>

          {!sanityConfigured ? (
            <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-10 text-center text-white/55">
              Blog content is not available.
            </div>
          ) : (
            <div className="">
              <BlogClient posts={posts} featuredPost={featuredPost} categories={categories} />

              {posts.length === 0 && (
                <div className="my-40 text-center">
                  <div
                    className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <span className="text-2xl">✍️</span>
                  </div>
                  <p className="mb-3 text-xl text-white/30">No articles yet.</p>
                  <p className="text-sm text-white/20">
                    Content will appear here automatically when published through Sanity CMS or via
                    Make.com automation.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <div className="pt-10 flex  h-[500px] items-end">

      <Footer />
      </div>
    </div>
  );
}
