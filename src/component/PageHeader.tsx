import React, { useState, useRef, useEffect } from "react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title?: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  postCount?: number;
  backgroundImage?: string;
  onSearch?: (query: string) => void;
  onFilter?: (category: string) => void;
}

const CATEGORIES = [
  "All",
  "Design",
  "Engineering",
  "Product",
  "Growth",
  "Marketing",
  "Productivity",
];

const PageHeader: React.FC<PageHeaderProps> = ({

  breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "#" },
  ],
  backgroundImage = "https://picsum.photos/id/1015/1600/600",
  onSearch,
  onFilter,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [submitted, setSubmitted] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Focus input when search opens
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    setSubmitted(true);
    onSearch?.(searchQuery.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
    if (e.key === "Escape") { setSearchOpen(false); setSearchQuery(""); }
  };

  const handleCategorySelect = (cat: string) => {
    setActiveCategory(cat);
    onFilter?.(cat);
    setFilterOpen(false);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSubmitted(false);
    inputRef.current?.focus();
    onSearch?.("");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap');
        .ph-serif { font-family: 'Playfair Display', Georgia, serif; }
        .ph-sans  { font-family: 'DM Sans', sans-serif; }

        @keyframes phFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes phFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes dropDown {
          from { opacity: 0; transform: translateY(-8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes expandWidth {
          from { width: 0; opacity: 0; }
          to   { width: 100%; opacity: 1; }
        }

        .ph-anim-1 { animation: phFadeIn  0.6s 0.0s both ease-out; }
        .ph-anim-2 { animation: phFadeUp  0.6s 0.1s both ease-out; }
        .ph-anim-3 { animation: phFadeUp  0.6s 0.22s both ease-out; }
        .ph-anim-4 { animation: phFadeUp  0.6s 0.34s both ease-out; }
        .ph-anim-5 { animation: phFadeUp  0.6s 0.44s both ease-out; }

        .dropdown-anim { animation: dropDown 0.2s ease both; }

        .search-bar-anim { animation: expandWidth 0.3s cubic-bezier(0.34,1.2,0.64,1) both; }

        .ph-input::placeholder { color: rgba(156,163,175,0.7); }
        .ph-input:focus { outline: none; }

        .cat-item { transition: background 0.15s, color 0.15s, padding-left 0.15s; }
        .cat-item:hover { padding-left: 1.25rem; }
      `}</style>

      <header className="ph-sans relative w-full z-10 " >

        {/* Background */}
        <div aria-hidden="true" className="ph-anim-1 absolute inset-0">
          <img src={backgroundImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-gray-950/95 via-gray-950/80 to-gray-950/50" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent" />
        <div aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8  py-12 sm:py-20">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="ph-anim-2 mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
              {breadcrumbs.map((crumb, i) => {
                const isLast = i === breadcrumbs.length - 1;
                return (
                  <li key={i} className="flex items-center gap-1.5">
                    {i > 0 && (
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 flex-shrink-0">
                        <polyline points="9,18 15,12 9,6" />
                      </svg>
                    )}
                    {isLast ? (
                      <span aria-current="page" className="text-indigo-400 font-semibold">{crumb.label}</span>
                    ) : (
                      <a href={crumb.href} className="text-gray-400 hover:text-white transition-colors duration-150 flex items-center gap-1">
                        {i === 0 && (
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                            <polyline points="9,22 9,12 15,12 15,22"/>
                          </svg>
                        )}
                        {crumb.label}
                      </a>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>


          {/* Action row */}
          <div className="ph-anim-5 flex flex-wrap items-center gap-3">

            {/* ── SEARCH ── */}
            <div ref={searchRef} className="relative">
              {!searchOpen ? (
                <button
                  type="button"
                  onClick={() => { setSearchOpen(true); setFilterOpen(false); }}
                  className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-500/50 text-gray-400 hover:text-white text-xs font-medium px-4 py-2 rounded-full transition-all duration-200 backdrop-blur-sm"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                  </svg>
                  Search posts
                </button>
              ) : (
                <div className="search-bar-anim flex items-center gap-2 bg-gray-900/90 border border-indigo-500/60 backdrop-blur-md rounded-full px-3 py-1.5 shadow-lg shadow-indigo-500/10">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                  </svg>
                  <input
                    ref={inputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); setSubmitted(false); }}
                    onKeyDown={handleKeyDown}
                    placeholder="Search posts..."
                    aria-label="Search posts"
                    className="ph-input bg-transparent text-white text-xs w-48 sm:w-64"
                  />
                  {searchQuery && (
                    <button type="button" onClick={clearSearch} aria-label="Clear search" className="text-gray-500 hover:text-gray-300 transition-colors flex-shrink-0">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleSearch}
                    disabled={!searchQuery.trim()}
                    className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold px-3 py-1 rounded-full transition-colors duration-150"
                  >
                    {submitted ? (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20,6 9,17 4,12"/></svg>
                    ) : "Go"}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setSearchOpen(false); setSearchQuery(""); setSubmitted(false); }}
                    aria-label="Close search"
                    className="text-gray-500 hover:text-gray-300 transition-colors flex-shrink-0 ml-1"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  </button>
                </div>
              )}

              {/* Search results hint */}
              {submitted && searchQuery && (
                <div className="dropdown-anim absolute top-full left-0 mt-2 w-64 bg-gray-900/95 border border-white/10 rounded-2xl p-4 shadow-xl backdrop-blur-md z-50">
                  <div className="flex items-center gap-2 text-xs text-indigo-400">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20,6 9,17 4,12"/></svg>
                    Showing filtered results below
                  </div>
                </div>
              )}
            </div>

            {/* ── FILTER ── */}
            <div ref={filterRef} className="relative">
              <button
                type="button"
                onClick={() => { setFilterOpen((o) => !o); setSearchOpen(false); }}
                aria-expanded={filterOpen}
                aria-haspopup="listbox"
                className={`flex items-center gap-2 border text-xs font-medium px-4 py-2 rounded-full transition-all duration-200 backdrop-blur-sm ${
                  activeCategory !== "All"
                    ? "bg-indigo-600/20 border-indigo-500/60 text-indigo-300 hover:bg-indigo-600/30"
                    : "bg-white/5 hover:bg-white/10 border-white/10 hover:border-indigo-500/50 text-gray-400 hover:text-white"
                }`}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/>
                </svg>
                {activeCategory === "All" ? "Filter by category" : activeCategory}
                {activeCategory !== "All" && (
                  <span
                    role="button"
                    aria-label="Clear filter"
                    onClick={(e) => { e.stopPropagation(); handleCategorySelect("All"); }}
                    className="ml-1 hover:text-white transition-colors"
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  </span>
                )}
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`transition-transform duration-200 ${filterOpen ? "rotate-180" : ""}`}>
                  <polyline points="6,9 12,15 18,9"/>
                </svg>
              </button>

              {/* Dropdown */}
              {filterOpen && (
                <div
                  role="listbox"
                  aria-label="Filter by category"
                  className=" dropdown-anim absolute top-full left-0 mt-2 w-52 bg-gray-900/95 border border-white/10 rounded-2xl overflow-hidden shadow-xl backdrop-blur-md z-50 py-2"
                >
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest px-4 py-2">Category</p>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="option"
                      aria-selected={activeCategory === cat}
                      onClick={() => handleCategorySelect(cat)}
                      className={`cat-item w-full text-left text-sm px-4 py-2.5 flex items-center justify-between transition-all duration-150 ${
                        activeCategory === cat
                          ? "bg-indigo-600/20 text-indigo-300 font-semibold"
                          : "text-gray-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span>{cat}</span>
                      {activeCategory === cat && (
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                          <polyline points="20,6 9,17 4,12"/>
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ── RSS ── */}
            <a
              href="#rss"
              className="flex items-center gap-2 text-gray-500 hover:text-orange-400 text-xs font-medium transition-colors duration-150"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1" fill="currentColor"/>
              </svg>
              RSS Feed
            </a>

            {/* Active filter badge */}
            {(searchQuery && submitted) && activeCategory !== "All" && (
              <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-xs text-gray-400">
                <span className="text-indigo-400 font-semibold">{activeCategory}</span>
                <span>+</span>
                <span className="text-indigo-400 font-semibold">"{searchQuery}"</span>
              </div>
            )}
          </div>
        </div>

        {/* Bottom fade */}
      </header>
    </>
  );
};

export default PageHeader;