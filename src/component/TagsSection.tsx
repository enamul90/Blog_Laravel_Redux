import React, { useState } from "react";

interface Tag {
  id: number;
  name: string;
  postCount: number;
  size: "xs" | "sm" | "md" | "lg" | "xl";
}

const tags: Tag[] = [
  { id: 1,  name: "React",          postCount: 128, size: "xl"  },
  { id: 2,  name: "Design Systems", postCount: 94,  size: "lg"  },
  { id: 3,  name: "TypeScript",     postCount: 112, size: "xl"  },
  { id: 4,  name: "UX Writing",     postCount: 47,  size: "sm"  },
  { id: 5,  name: "Productivity",   postCount: 63,  size: "md"  },
  { id: 6,  name: "Tailwind",       postCount: 89,  size: "lg"  },
  { id: 7,  name: "Startups",       postCount: 71,  size: "md"  },
  { id: 8,  name: "AI",             postCount: 156, size: "xl"  },
  { id: 9,  name: "Branding",       postCount: 38,  size: "xs"  },
  { id: 10, name: "Node.js",        postCount: 55,  size: "sm"  },
  { id: 11, name: "Career",         postCount: 44,  size: "sm"  },
  { id: 12, name: "CSS",            postCount: 76,  size: "md"  },
  { id: 13, name: "Leadership",     postCount: 33,  size: "xs"  },
  { id: 14, name: "APIs",           postCount: 61,  size: "md"  },
  { id: 15, name: "Open Source",    postCount: 49,  size: "sm"  },
  { id: 16, name: "Growth Hacking", postCount: 82,  size: "lg"  },
  { id: 17, name: "DevOps",         postCount: 57,  size: "sm"  },
  { id: 18, name: "Figma",          postCount: 91,  size: "lg"  },
  { id: 19, name: "Python",         postCount: 103, size: "xl"  },
  { id: 20, name: "SEO",            postCount: 40,  size: "xs"  },
  { id: 21, name: "Next.js",        postCount: 88,  size: "lg"  },
  { id: 22, name: "Mental Health",  postCount: 36,  size: "xs"  },
  { id: 23, name: "Web3",           postCount: 52,  size: "sm"  },
  { id: 24, name: "Accessibility",  postCount: 45,  size: "sm"  },
];

const sizeClasses = {
  xs: "text-xs px-3 py-1.5",
  sm: "text-sm px-4 py-2",
  md: "text-sm px-5 py-2.5 font-semibold",
  lg: "text-base px-5 py-2.5 font-semibold",
  xl: "text-lg px-6 py-3 font-bold",
};

const tagColors = [
  { base: "bg-violet-50 text-violet-700 border-violet-200 hover:bg-violet-600 hover:text-white hover:border-violet-600" },
  { base: "bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-600 hover:text-white hover:border-sky-600" },
  { base: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-600 hover:text-white hover:border-emerald-600" },
  { base: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-500 hover:text-white hover:border-amber-500" },
  { base: "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-600 hover:text-white hover:border-rose-600" },
  { base: "bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-600 hover:text-white hover:border-indigo-600" },
  { base: "bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-500 hover:text-white hover:border-orange-500" },
];

const TagsSection: React.FC = () => {
  const [selected, setSelected] = useState<number[]>([]);

  const toggle = (id: number) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');
        .tag-chip {
          transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .tag-chip:hover {
          transform: translateY(-2px) scale(1.04);
        }
        .tag-chip:active {
          transform: scale(0.97);
        }
      `}</style>

      <section className="bg-white py-16 sm:py-20" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="flex items-end justify-between mb-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-1">Explore</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900" style={{ fontFamily: "Georgia, serif" }}>
                Trending Topics
              </h2>
            </div>
            {selected.length > 0 && (
              <button
                onClick={() => setSelected([])}
                className="text-xs font-semibold text-gray-400 hover:text-gray-700 transition-colors duration-150 underline underline-offset-2"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Subtext */}
          <p className="text-gray-400 text-sm mb-10">
            {selected.length === 0
              ? `${tags.length} topics · Click to filter`
              : `${selected.length} topic${selected.length > 1 ? "s" : ""} selected`}
          </p>

          {/* Tag cloud */}
          <div className="flex flex-wrap gap-3">
            {tags.map((tag, i) => {
              const color = tagColors[i % tagColors.length];
              const isSelected = selected.includes(tag.id);

              return (
                <button
                  key={tag.id}
                  onClick={() => toggle(tag.id)}
                  className={`tag-chip inline-flex items-center gap-2 rounded-full border cursor-pointer ${sizeClasses[tag.size]} ${
                    isSelected
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200"
                      : color.base
                  }`}
                >
                  <span># {tag.name}</span>
                  <span className={`text-xs rounded-full px-1.5 py-0.5 leading-none font-normal ${
                    isSelected ? "bg-white/20 text-white" : "bg-black/5 text-current"
                  }`}>
                    {tag.postCount}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected tags summary */}
          {selected.length > 0 && (
            <div className="mt-10 pt-8 border-t border-gray-100">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-semibold text-gray-500">Filtering by:</span>
                {selected.map((id) => {
                  const tag = tags.find((t) => t.id === id)!;
                  return (
                    <span
                      key={id}
                      className="inline-flex items-center gap-1.5 bg-indigo-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full"
                    >
                      #{tag.name}
                      <button
                        onClick={() => toggle(id)}
                        className="hover:text-indigo-200 transition-colors ml-0.5"
                      >
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                        </svg>
                      </button>
                    </span>
                  );
                })}
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  Browse results
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/>
                  </svg>
                </a>
              </div>
            </div>
          )}

        </div>
      </section>
    </>
  );
};

export default TagsSection;