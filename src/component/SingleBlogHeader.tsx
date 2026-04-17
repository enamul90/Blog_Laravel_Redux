import React, { useState, useRef, useEffect } from "react";

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
}

interface SingleBlogHeaderProps {
  blogTitle?: string;
  blogCategory?: string;
  blogDate?: string;
  readTime?: string;
  author?: string;
  authorAvatar?: string;
  views?: string;
  breadcrumbs?: BreadcrumbItem[];
  backgroundImage?: string;
}

const SingleBlogHeader: React.FC<SingleBlogHeaderProps> = ({
  blogTitle = "The Art of Minimal UI: Less Is More in Modern Interfaces",
  blogCategory = "Design",
  blogDate = "March 4, 2026",
  readTime = "5 min read",
  author = "Sarah Chen",
  authorAvatar = "https://picsum.photos/id/1011/80/80",
  views = "12.4k",
  breadcrumbs = [
    { label: "Home",  href: "#" },
    { label: "Blog",  href: "#" },
    { label: "Design", href: "#" },
    { label: "The Art of Minimal UI" },
  ],
  backgroundImage = "https://picsum.photos/id/1018/1600/700",
}) => {
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(248);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLike = () => {
    setLiked((l) => !l);
    setLikeCount((c) => liked ? c - 1 : c + 1);
  };

  const categoryColors: Record<string, string> = {
    Design:      "bg-violet-500/20 text-violet-300 border-violet-500/30",
    Engineering: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    Product:     "bg-amber-500/20 text-amber-300 border-amber-500/30",
    Growth:      "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    Marketing:   "bg-rose-500/20 text-rose-300 border-rose-500/30",
  };

  const truncateLabel = (label: string, max = 28) =>
    label.length > max ? label.slice(0, max) + "…" : label;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@400;500;600&display=swap');
        .sbh-serif { font-family: 'Playfair Display', Georgia, serif; }
        .sbh-sans  { font-family: 'DM Sans', sans-serif; }

        @keyframes sbhFadeIn  { from { opacity:0; } to { opacity:1; } }
        @keyframes sbhFadeUp  { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes sbhPop     { from { opacity:0; transform:scale(0.9); } to { opacity:1; transform:scale(1); } }

        .sbh-a1 { animation: sbhFadeIn  0.7s 0.00s both ease-out; }
        .sbh-a2 { animation: sbhFadeUp  0.6s 0.10s both ease-out; }
        .sbh-a3 { animation: sbhFadeUp  0.6s 0.22s both ease-out; }
        .sbh-a4 { animation: sbhFadeUp  0.6s 0.34s both ease-out; }
        .sbh-a5 { animation: sbhFadeUp  0.6s 0.46s both ease-out; }
        .sbh-a6 { animation: sbhPop     0.5s 0.56s both ease-out; }

        .sbh-action {
          transition: background 0.15s, transform 0.15s, color 0.15s;
        }
        .sbh-action:hover { transform: translateY(-1px); }
        .sbh-action:active { transform: scale(0.95); }

        .sbh-progress {
          position: fixed;
          top: 0; left: 0;
          height: 3px;
          background: linear-gradient(to right, #6366f1, #8b5cf6);
          z-index: 999;
          transition: width 0.1s linear;
        }
      `}</style>

      {/* Reading progress bar */}
      <ReadingProgress />

      <header className="sbh-sans relative w-full" >

        {/* BG image */}
        <div aria-hidden="true" className="sbh-a1 absolute inset-0">
          <img src={backgroundImage} alt="" className="w-full h-full object-cover" />
        </div>

        {/* Overlays */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/75 to-gray-950/40" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-gray-950/60 via-transparent to-transparent" />

        {/* Left accent */}
        <div aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 pt-12 pb-14 sm:pt-16 sm:pb-18">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="sbh-a2 mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs">
              {breadcrumbs.map((crumb, i) => {
                const isLast = i === breadcrumbs.length - 1;
                return (
                  <li key={i} className="flex items-center gap-1.5 min-w-0">
                    {i > 0 && (
                      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 flex-shrink-0">
                        <polyline points="9,18 15,12 9,6"/>
                      </svg>
                    )}
                    {isLast ? (
                      <span aria-current="page" className="text-indigo-400 font-semibold truncate max-w-[160px] sm:max-w-[220px]" title={crumb.label}>
                        {truncateLabel(crumb.label)}
                      </span>
                    ) : (
                      <a href={crumb.href} className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors duration-150 whitespace-nowrap">
                        {i === 0 && (
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

          {/* Category + read time */}
          <div className="sbh-a3 flex flex-wrap items-center gap-2.5 mb-5">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border backdrop-blur-sm ${categoryColors[blogCategory] ?? "bg-white/10 text-white/70 border-white/20"}`}>
              {blogCategory}
            </span>
            <span className="flex items-center gap-1.5 text-gray-400 text-xs">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
              </svg>
              {readTime}
            </span>
            <span className="flex items-center gap-1.5 text-gray-400 text-xs">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
              </svg>
              {views} views
            </span>
          </div>

          {/* Blog title */}
          <h1 className="sbh-a4 sbh-serif text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-6 max-w-4xl">
            {blogTitle}
          </h1>

          {/* Author row */}
          <div className="sbh-a5 flex items-center gap-3 mb-8">
            <img
              src={authorAvatar}
              alt={author}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/40 shadow-md"
            />
            <div>
              <p className="text-white text-sm font-semibold leading-none">{author}</p>
              <p className="text-gray-400 text-xs mt-1">{blogDate}</p>
            </div>
            <a
              href="#"
              className="ml-2 text-xs font-semibold text-indigo-400 border border-indigo-500/30 hover:bg-indigo-500/10 px-3 py-1 rounded-full transition-colors duration-150"
            >
              Follow
            </a>
          </div>

          {/* Action bar */}
          <div className="sbh-a6 flex flex-wrap items-center gap-2">

            {/* Like */}
            <button
              type="button"
              onClick={handleLike}
              aria-pressed={liked}
              aria-label={liked ? "Unlike post" : "Like post"}
              className={`sbh-action flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 ${
                liked
                  ? "bg-rose-500/20 border-rose-500/40 text-rose-300"
                  : "bg-white/5 border-white/10 text-gray-400 hover:border-rose-500/40 hover:text-rose-300"
              }`}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              {likeCount.toLocaleString()}
            </button>

            {/* Bookmark */}
            <button
              type="button"
              onClick={() => setBookmarked((b) => !b)}
              aria-pressed={bookmarked}
              aria-label={bookmarked ? "Remove bookmark" : "Bookmark post"}
              className={`sbh-action flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 ${
                bookmarked
                  ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
                  : "bg-white/5 border-white/10 text-gray-400 hover:border-amber-500/40 hover:text-amber-300"
              }`}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill={bookmarked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
              {bookmarked ? "Saved" : "Save"}
            </button>

            {/* Copy link */}
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy link to post"
              className={`sbh-action flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 ${
                copied
                  ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                  : "bg-white/5 border-white/10 text-gray-400 hover:border-white/30 hover:text-white"
              }`}
            >
              {copied ? (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20,6 9,17 4,12"/></svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                  </svg>
                  Copy link
                </>
              )}
            </button>

            {/* Share */}
            <div className="flex items-center gap-1.5 ml-1">
              {[
                { label: "Twitter", color: "hover:text-sky-400", icon: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/> },
                { label: "LinkedIn", color: "hover:text-sky-500", icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></> },
                { label: "Facebook", color: "hover:text-blue-400", icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/> },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={`Share on ${s.label}`}
                  className={`sbh-action w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-500 ${s.color} transition-all duration-150`}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">{s.icon}</svg>
                </a>
              ))}
            </div>
          </div>
        </div>

      </header>
    </>
  );
};

// ── Reading progress bar ───────────────────────────────────
const ReadingProgress: React.FC = () => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setWidth(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <div className="sbh-progress" style={{ width: `${width}%` }} aria-hidden="true" />;
};

export default SingleBlogHeader; 