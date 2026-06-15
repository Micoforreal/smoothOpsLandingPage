"use client";

interface CategoryFilterProps {
  categories: { _id: string; title: string; slug: string; color?: string }[];
  activeCategory: string | null;
  onSelect: (slug: string | null) => void;
}

export default function CategoryFilter({ categories, activeCategory, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
          activeCategory === null
            ? "text-white bg-white/10 border border-white/20"
            : "text-white/40 bg-white/[0.03] border border-white/[0.06] hover:text-white/70 hover:bg-white/[0.06]"
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat._id}
          onClick={() => onSelect(cat.slug)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            activeCategory === cat.slug
              ? "text-white border"
              : "text-white/40 bg-white/[0.03] border border-white/[0.06] hover:text-white/70 hover:bg-white/[0.06]"
          }`}
          style={
            activeCategory === cat.slug && cat.color
              ? {
                  background: `${cat.color}18`,
                  borderColor: `${cat.color}40`,
                  color: cat.color,
                }
              : undefined
          }
        >
          {cat.title}
        </button>
      ))}
    </div>
  );
}
