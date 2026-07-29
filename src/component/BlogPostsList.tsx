import React, { useState, useMemo } from "react";

interface Post {
  id: number;
  category: string;
  title: string;
  description: string;
  author: string;
  authorAvatar: number;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

const ALL_POSTS: Post[] = [
  {
    id: 1,
    category: "Design",
    title: "The Art of Minimal UI: Less Is More in Modern Interfaces",
    description:
      "Discover how stripping away visual noise leads to more powerful, focused user experiences that convert and delight.",
    author: "Sarah Chen",
    authorAvatar: 1011,
    date: "Mar 4, 2026",
    readTime: "5 min",
    image: "https://picsum.photos/id/1018/800/500",
    featured: true,
  },
  {
    id: 2,
    category: "Engineering",
    title: "TypeScript Patterns That Will Change How You Write React",
    description:
      "Advanced generic patterns, discriminated unions, and type-safe hooks that make your codebase bulletproof.",
    author: "James Orwell",
    authorAvatar: 1012,
    date: "Mar 2, 2026",
    readTime: "8 min",
    image: "https://picsum.photos/id/1015/800/500",
  },
  {
    id: 3,
    category: "Product",
    title: "From Idea to Launch: A Founder's Honest Playbook",
    description:
      "What nobody tells you about shipping your first product — the pivots, the failures, and the breakthroughs.",
    author: "Maya Patel",
    authorAvatar: 1013,
    date: "Feb 28, 2026",
    readTime: "6 min",
    image: "https://picsum.photos/id/1019/800/500",
  },
  {
    id: 4,
    category: "Growth",
    title: "Content Strategy That Drives Compounding Traffic",
    description:
      "How to build a content flywheel that grows while you sleep — proven tactics from 0 to 100k monthly readers.",
    author: "Leo Nakamura",
    authorAvatar: 1014,
    date: "Feb 25, 2026",
    readTime: "7 min",
    image: "https://picsum.photos/id/1043/800/500",
  },
  {
    id: 5,
    category: "Design",
    title: "Color Theory for Digital Interfaces in 2026",
    description:
      "A deep dive into how color psychology shapes user behavior and how to wield it intentionally in your product.",
    author: "Aria Bloom",
    authorAvatar: 1016,
    date: "Feb 22, 2026",
    readTime: "4 min",
    image: "https://picsum.photos/id/1060/800/500",
  },
  {
    id: 6,
    category: "Engineering",
    title: "Building Real-Time Features Without the Complexity",
    description:
      "WebSockets, SSE, or polling? Break down the tradeoffs so you can ship live features without the headache.",
    author: "Dan Rivers",
    authorAvatar: 1025,
    date: "Feb 20, 2026",
    readTime: "9 min",
    image: "https://picsum.photos/id/1074/800/500",
  },
  {
    id: 7,
    category: "Product",
    title: "How to Run Effective User Research on a Tight Budget",
    description:
      "You don't need an enterprise research budget to get powerful insights. Here's how scrappy teams do it.",
    author: "Maya Patel",
    authorAvatar: 1013,
    date: "Feb 17, 2026",
    readTime: "5 min",
    image: "https://picsum.photos/id/1035/800/500",
  },
  {
    id: 8,
    category: "Marketing",
    title: "The SEO Playbook That Still Works in the Age of AI Search",
    description:
      "Search is changing fast. Here's what's working right now — and what to stop wasting time on.",
    author: "Sarah Chen",
    authorAvatar: 1011,
    date: "Feb 14, 2026",
    readTime: "6 min",
    image: "https://picsum.photos/id/1047/800/500",
  },
  {
    id: 9,
    category: "Growth",
    title: "Retention Is the New Acquisition: A Practical Framework",
    description:
      "Churn is killing your growth. This framework helps you understand why users leave and how to keep them.",
    author: "Leo Nakamura",
    authorAvatar: 1014,
    date: "Feb 10, 2026",
    readTime: "7 min",
    image: "https://picsum.photos/id/1050/800/500",
  },
  {
    id: 10,
    category: "Engineering",
    title: "Mastering React Server Components in Production",
    description:
      "RSC changes how you think about data fetching and component boundaries. Here's everything you need to know.",
    author: "James Orwell",
    authorAvatar: 1012,
    date: "Feb 7, 2026",
    readTime: "10 min",
    image: "https://picsum.photos/id/1062/800/500",
  },
  {
    id: 11,
    category: "Design",
    title: "Motion Design Principles Every UI Designer Should Know",
    description:
      "Animation isn't decoration — it's communication. Learn the principles that make interfaces feel alive and intentional.",
    author: "Aria Bloom",
    authorAvatar: 1016,
    date: "Feb 4, 2026",
    readTime: "5 min",
    image: "https://picsum.photos/id/1080/800/500",
  },
  {
    id: 12,
    category: "Product",
    title: "Writing Product Specs That Engineers Actually Love",
    description:
      "Vague specs kill velocity. Here's a battle-tested template for writing specs that get built right the first time.",
    author: "Dan Rivers",
    authorAvatar: 1025,
    date: "Feb 1, 2026",
    readTime: "6 min",
    image: "https://picsum.photos/id/1082/800/500",
  },
];

const POSTS_PER_PAGE = 6;

const CATEGORIES = ["All", "Design", "Engineering", "Product", "Growth", "Marketing"];

const SORT_OPTIONS: { value: "latest" | "oldest" | "popular"; label: string }[] = [
  { value: "latest", label: "Latest" },
  { value: "oldest", label: "Oldest" },
  { value: "popular", label: "Longest read" },
];

const categoryColors: Record<string, string> = {
  Design: "bg-violet-100 text-violet-700",
  Engineering: "bg-sky-100 text-sky-700",
  Product: "bg-amber-100 text-amber-700",
  Growth: "bg-emerald-100 text-emerald-700",
  Marketing: "bg-rose-100 text-rose-700",
};

const categoryActiveColors: Record<string, string> = {
  Design: "bg-violet-600 text-white shadow-sm shadow-violet-200",
  Engineering: "bg-sky-600 text-white shadow-sm shadow-sky-200",
  Product: "bg-amber-600 text-white shadow-sm shadow-amber-200",
  Growth: "bg-emerald-600 text-white shadow-sm shadow-emerald-200",
  Marketing: "bg-rose-600 text-white shadow-sm shadow-rose-200",
};

// ── Grid Card ──────────────────────────────────────────────
const GridCard: React.FC<{ post: Post }> = ({ post }) => (
  <a
    href="blog-details/pp"
    className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
  >
    <div className="relative overflow-hidden h-48 bg-gray-100 shrink-0">
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <span
        className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[post.category] ?? "bg-gray-100 text-gray-600"}`}
      >
        {post.category}
      </span>
      {post.featured && (
        <span className="absolute top-3 right-3 bg-indigo-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
          Featured
        </span>
      )}
    </div>
    <div className="flex flex-col flex-1 p-5">
      <h3
        className="font-bold text-gray-900 text-base leading-snug mb-2 group-hover:text-indigo-600 transition-colors duration-200 line-clamp-2"
        style={{ fontFamily: "Georgia, serif" }}
      >
        {post.title}
      </h3>
      <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 flex-1">
        {post.description}
      </p>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <img
            src={`https://picsum.photos/id/${post.authorAvatar}/40/40`}
            alt={post.author}
            className="w-7 h-7 rounded-full object-cover ring-1 ring-gray-200"
          />
          <div>
            <p className="text-xs font-semibold text-gray-700 leading-none">
              {post.author}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">{post.date}</p>
          </div>
        </div>
        <span className="text-xs text-gray-400 font-mono">
          {post.readTime} read
        </span>
      </div>
    </div>
  </a>
);

// ── List Card ──────────────────────────────────────────────
const ListCard: React.FC<{ post: Post }> = ({ post }) => (
  <a
    href="blog-details/pp"
    className="group flex gap-4 sm:gap-6 bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 p-4 sm:p-5"
  >
    <div className="relative overflow-hidden rounded-xl bg-gray-100 shrink-0 w-28 h-28 sm:w-36 sm:h-36">
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      {post.featured && (
        <span className="absolute top-2 left-2 bg-indigo-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-md leading-none">
          ★
        </span>
      )}
    </div>
    <div className="flex flex-col flex-1 min-w-0 justify-between py-0.5">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span
            className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${categoryColors[post.category] ?? "bg-gray-100 text-gray-600"}`}
          >
            {post.category}
          </span>
          <span className="text-xs text-gray-400 font-mono">
            {post.readTime} read
          </span>
        </div>
        <h3
          className="font-bold text-gray-900 text-base sm:text-lg leading-snug mb-1.5 group-hover:text-indigo-600 transition-colors duration-200 line-clamp-2"
          style={{ fontFamily: "Georgia, serif" }}
        >
          {post.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 hidden sm:block">
          {post.description}
        </p>
      </div>
      <div className="flex items-center gap-2 mt-3">
        <img
          src={`https://picsum.photos/id/${post.authorAvatar}/40/40`}
          alt={post.author}
          className="w-6 h-6 rounded-full object-cover ring-1 ring-gray-200 shrink-0"
        />
        <p className="text-xs font-semibold text-gray-600">{post.author}</p>
        <span className="text-gray-300 text-xs">·</span>
        <p className="text-xs text-gray-400">{post.date}</p>
      </div>
    </div>
  </a>
);

// ── Pagination ─────────────────────────────────────────────
const Pagination: React.FC<{
  current: number;
  total: number;
  onChange: (p: number) => void;
}> = ({ current, total, onChange }) => {
  const pages = useMemo(() => {
    const arr: (number | "...")[] = [];
    if (total <= 7) {
      for (let i = 1; i <= total; i++) arr.push(i);
    } else {
      arr.push(1);
      if (current > 3) arr.push("...");
      for (
        let i = Math.max(2, current - 1);
        i <= Math.min(total - 1, current + 1);
        i++
      )
        arr.push(i);
      if (current < total - 2) arr.push("...");
      arr.push(total);
    }
    return arr;
  }, [current, total]);

  return (
    <div className="flex items-center justify-center gap-1.5 mt-12">
      {/* Prev */}
      <button
        type="button"
        onClick={() => onChange(current - 1)}
        disabled={current === 1}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-150"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="15,18 9,12 15,6" />
        </svg>
        <span className="hidden sm:inline">Prev</span>
      </button>

      {/* Pages */}
      {pages.map((p, i) =>
        p === "..." ? (
          <span
            key={`ellipsis-${i}`}
            className="px-2 py-2 text-gray-400 text-sm select-none"
          >
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p as number)}
            aria-current={current === p ? "page" : undefined}
            className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all duration-150 ${
              current === p
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
            }`}
          >
            {p}
          </button>
        ),
      )}

      {/* Next */}
      <button
        type="button"
        onClick={() => onChange(current + 1)}
        disabled={current === total}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-150"
      >
        <span className="hidden sm:inline">Next</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9,18 15,12 9,6" />
        </svg>
      </button>
    </div>
  );
};

// ── Sort Dropdown ──────────────────────────────────────────
const SortDropdown: React.FC<{
  value: "latest" | "oldest" | "popular";
  onChange: (v: "latest" | "oldest" | "popular") => void;
}> = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const activeLabel = SORT_OPTIONS.find((o) => o.value === value)?.label;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-600 hover:border-gray-300 hover:text-gray-900 transition-colors duration-150"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 6h18M6 12h12M10 18h4" />
        </svg>
        {activeLabel}
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        >
          <polyline points="6,9 12,15 18,9" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 mt-2 w-40 bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden z-10"
        >
          {SORT_OPTIONS.map((opt) => (
            <li key={opt.value}>
              <button
                type="button"
                role="option"
                aria-selected={value === opt.value}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2 text-sm transition-colors duration-100 ${
                  value === opt.value
                    ? "bg-indigo-50 text-indigo-700 font-semibold"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// ── Main Component ─────────────────────────────────────────
const BlogPostsList: React.FC = () => {
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"latest" | "oldest" | "popular">(
    "latest",
  );
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let posts =
      activeCategory === "All"
        ? ALL_POSTS
        : ALL_POSTS.filter((p) => p.category === activeCategory);
    if (sortBy === "oldest") posts = [...posts].reverse();
    if (sortBy === "popular")
      posts = [...posts].sort(
        (a, b) => parseInt(b.readTime) - parseInt(a.readTime),
      );
    return posts;
  }, [activeCategory, sortBy]);

  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE);
  const paginated = filtered.slice(
    (page - 1) * POSTS_PER_PAGE,
    page * POSTS_PER_PAGE,
  );

  const handleCategory = (cat: string) => {
    setActiveCategory(cat);
    setPage(1);
  };
  const handleSort = (s: "latest" | "oldest" | "popular") => {
    setSortBy(s);
    setPage(1);
  };
  const handlePage = (p: number) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');
        .bl-sans { font-family: 'DM Sans', sans-serif; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>

      <section className="bl-sans bg-gray-50 py-10 sm:py-14 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* ── Category filter ── */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              const activeClass =
                cat === "All"
                  ? "bg-gray-900 text-white shadow-sm"
                  : (categoryActiveColors[cat] ?? "bg-gray-900 text-white shadow-sm");
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategory(cat)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? activeClass
                      : "bg-white text-gray-500 border border-gray-200 hover:border-gray-300 hover:text-gray-800"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* ── Toolbar ── */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            {/* ── Results count ── */}
            <p className="text-xs text-gray-400 ">
              Showing{" "}
              <span className="font-semibold text-gray-600">
                {filtered.length === 0 ? 0 : (page - 1) * POSTS_PER_PAGE + 1}–
                {Math.min(page * POSTS_PER_PAGE, filtered.length)}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-gray-600">
                {filtered.length}
              </span>{" "}
              posts
              {activeCategory !== "All" && (
                <>
                  {" "}
                  in{" "}
                  <span className="font-semibold text-indigo-600">
                    {activeCategory}
                  </span>
                </>
              )}
            </p>

            {/* Right controls */}
            <div className="flex items-center gap-3 shrink-0">
              <SortDropdown value={sortBy} onChange={handleSort} />

              <div className="flex items-center gap-1 border-l border-gray-200 pl-3">
                <button
                  type="button"
                  onClick={() => setLayout("grid")}
                  aria-label="Grid layout"
                  aria-pressed={layout === "grid"}
                  className={`p-1.5 rounded-lg transition-all duration-150 ${layout === "grid" ? "bg-indigo-600 text-white shadow-sm" : "text-gray-400 hover:text-gray-700"}`}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() => setLayout("list")}
                  aria-label="List layout"
                  aria-pressed={layout === "list"}
                  className={`p-1.5 rounded-lg transition-all duration-150 ${layout === "list" ? "bg-indigo-600 text-white shadow-sm" : "text-gray-400 hover:text-gray-700"}`}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* ── Posts ── */}
          {paginated.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9ca3af"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>
              <p className="text-gray-500 font-semibold mb-1">No posts found</p>
              <p className="text-gray-400 text-sm">
                Try a different category or filter.
              </p>
              <button
                type="button"
                onClick={() => handleCategory("All")}
                className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                Clear filters
              </button>
            </div>
          ) : layout === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginated.map((post) => (
                <GridCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {paginated.map((post) => (
                <ListCard key={post.id} post={post} />
              ))}
            </div>
          )}

          {/* ── Pagination ── */}
          {totalPages > 1 && (
            <>
              <Pagination
                current={page}
                total={totalPages}
                onChange={handlePage}
              />
              <p className="text-center text-xs text-gray-400 mt-4">
                Page {page} of {totalPages}
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default BlogPostsList;
