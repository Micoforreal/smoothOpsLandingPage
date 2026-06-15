"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import BlogCard from "@/components/blog/BlogCard";
import CategoryFilter from "@/components/blog/CategoryFilter";
import { Post, Category } from "@/types";

interface BlogClientProps {
  posts: Post[];
  featuredPost: Post | null;
  categories: Category[];
}

export default function BlogClient({ posts, featuredPost, categories }: BlogClientProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    let result = posts;

    if (activeCategory) {
      result = result.filter((p) =>
        p.categories?.some((c) => c.slug === activeCategory)
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt?.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }

    return result;
  }, [posts, activeCategory, searchQuery]);

  const gridPosts = featuredPost
    ? filteredPosts.filter((p) => p._id !== featuredPost._id)
    : filteredPosts;

  const catOptions = categories.map((c) => ({
    _id: c._id,
    title: c.title,
    slug: c.slug,
    color: c.color,
  }));

  return (
    <div>
      {/* Featured post */}
      {featuredPost && !activeCategory && !searchQuery && (
        <div className="mb-14">
          <BlogCard post={featuredPost} featured />
        </div>
      )}

      {/* Filters + Search bar */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-10">
        <CategoryFilter
          categories={catOptions}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />
        <div className="relative w-full md:w-80 group">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 transition-colors group-focus-within:text-[#ff0066]" />
          <input
            id="blog-search"
            type="text"
            placeholder="Search articles, topics, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-5 py-3.5 text-sm text-white placeholder:text-white/30 rounded-2xl outline-none transition-all hover:bg-white/[0.06] focus:bg-white/[0.08] focus:border-[#ff0066]/50 focus:shadow-[0_0_20px_rgba(255,0,102,0.15)]"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(12px)",
            }}
          />
        </div>
      </div>

      {/* Grid */}
      {gridPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridPosts.map((post) => (
            <BlogCard key={post._id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24">
          <p className="text-white/30 text-lg mb-3">No articles found.</p>
          <p className="text-white/20 text-sm">Try adjusting your search or category filter.</p>
        </div>
      )}
    </div>
  );
}
