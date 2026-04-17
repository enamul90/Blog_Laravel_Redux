import React, { useState, useRef, useEffect } from "react";

// ── Types ──────────────────────────────────────────────────
interface BlogContentProps {
  title?: string;
  category?: string;
  author?: string;
  authorAvatar?: string;
  authorBio?: string;
  date?: string;
  readTime?: string;
  featuredImage?: string;
}

// ── Utility: reading progress ──────────────────────────────
const ReadingProgress: React.FC = () => {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      setWidth(
        el.scrollHeight - el.clientHeight > 0
          ? (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100
          : 0,
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 h-0.5 z-50 transition-none"
      style={{
        width: `${width}%`,
        background: "linear-gradient(to right,#6366f1,#8b5cf6)",
      }}
    />
  );
};

// ── Utility: lazy image ────────────────────────────────────
const LazyImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
}> = ({ src, alt, className = "", aspectRatio = "16/9" }) => {
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`relative overflow-hidden bg-gray-100 ${className}`}
      style={{ aspectRatio }}
    >
      {!loaded && (
        <div className="absolute inset-0 shimmer" aria-hidden="true" />
      )}
      {inView && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
};

// ── Blockquote ─────────────────────────────────────────────
const Blockquote: React.FC<{ children: React.ReactNode; author?: string }> = ({
  children,
  author,
}) => (
  <blockquote className="my-8 relative pl-6 border-l-4 border-indigo-500">
    <div
      aria-hidden="true"
      className="absolute -left-3 top-0 w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center"
    >
      <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
        <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
        <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
      </svg>
    </div>
    <p
      className="text-gray-700 text-lg sm:text-xl leading-relaxed italic"
      style={{ fontFamily: "Georgia, serif" }}
    >
      {children}
    </p>
    {author && (
      <cite className="block mt-3 text-sm text-indigo-500 font-semibold not-italic">
        — {author}
      </cite>
    )}
  </blockquote>
);

// ── Callout box ────────────────────────────────────────────
const Callout: React.FC<{
  type?: "info" | "tip" | "warning";
  children: React.ReactNode;
}> = ({ type = "info", children }) => {
  const styles = {
    info: {
      wrap: "bg-sky-50 border-sky-200",
      icon: "text-sky-500",
      label: "Note",
      svg: (
        <path
          d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm0 5v6m0 4h.01"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ),
    },
    tip: {
      wrap: "bg-emerald-50 border-emerald-200",
      icon: "text-emerald-500",
      label: "Tip",
      svg: (
        <>
          <path
            d="M12 2a7 7 0 0 1 7 7c0 2.5-1.5 4.5-3 6l-1 3H9l-1-3C6.5 13.5 5 11.5 5 9a7 7 0 0 1 7-7z"
            strokeWidth="2"
          />
          <line
            x1="9"
            y1="21"
            x2="15"
            y2="21"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      ),
    },
    warning: {
      wrap: "bg-amber-50 border-amber-200",
      icon: "text-amber-500",
      label: "Warning",
      svg: (
        <>
          <path
            d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
            strokeWidth="2"
          />
          <line
            x1="12"
            y1="9"
            x2="12"
            y2="13"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="12"
            y1="17"
            x2="12.01"
            y2="17"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      ),
    },
  };
  const s = styles[type];
  return (
    <div className={`my-6 flex gap-3 p-4 rounded-xl border ${s.wrap}`}>
      <svg
        className={`flex-shrink-0 mt-0.5 ${s.icon}`}
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        {s.svg}
      </svg>
      <div>
        <p
          className={`text-xs font-bold uppercase tracking-widest mb-1 ${s.icon}`}
        >
          {s.label}
        </p>
        <div className="text-sm text-gray-700 leading-relaxed">{children}</div>
      </div>
    </div>
  );
};

// ── Code block ─────────────────────────────────────────────
const CodeBlock: React.FC<{ language?: string; children: string }> = ({
  language = "tsx",
  children,
}) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(children).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="my-6 rounded-xl overflow-hidden border border-gray-800 shadow-lg">
      <div className="flex items-center justify-between bg-gray-900 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5" aria-hidden="true">
            {["bg-red-500", "bg-yellow-500", "bg-green-500"].map((c, i) => (
              <div key={i} className={`w-2.5 h-2.5 rounded-full ${c}`} />
            ))}
          </div>
          <span className="text-gray-500 text-xs font-mono ml-1">
            {language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors duration-150"
        >
          {copied ? (
            <>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#34d399"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <polyline points="20,6 9,17 4,12" />
              </svg>
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="bg-gray-950 text-gray-300 text-sm p-5 overflow-x-auto leading-relaxed font-mono whitespace-pre-wrap">
        <code>{children}</code>
      </pre>
    </div>
  );
};

// ── Table of contents ──────────────────────────────────────
const TOC: React.FC = () => {
  const [active, setActive] = useState(0);
  const sections = [
    "Introduction",
    "Why Less Is More",
    "Core Principles",
    "Typography & Space",
    "Practical Examples",
    "Conclusion",
  ];
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 my-8">
      <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
        Table of Contents
      </p>
      <ol className="space-y-1.5">
        {sections.map((s, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => setActive(i)}
              className={`w-full text-left flex items-center gap-2.5 text-sm px-3 py-1.5 rounded-lg transition-all duration-150 ${
                active === i
                  ? "bg-indigo-50 text-indigo-700 font-semibold"
                  : "text-gray-500 hover:text-gray-800 hover:bg-gray-100"
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${active === i ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-500"}`}
              >
                {i + 1}
              </span>
              {s}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
};

// ── Main Blog Content ──────────────────────────────────────
const BlogContent: React.FC<BlogContentProps> = ({
  title = "The Art of Minimal UI: Less Is More in Modern Interfaces",
  category = "Design",
  author = "Sarah Chen",
  authorAvatar = "https://picsum.photos/id/1011/80/80",
  authorBio = "UI/UX Designer at Acme. Writes about design systems, typography, and the intersection of art and technology.",
  date = "March 4, 2026",
  readTime = "5 min read",
  featuredImage = "https://picsum.photos/id/1018/1600/900",
}) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(248);
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleLike = () => {
    setLiked((l) => !l);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };
  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const categoryColors: Record<string, string> = {
    Design: "bg-violet-100 text-violet-700",
    Engineering: "bg-sky-100 text-sky-700",
    Product: "bg-amber-100 text-amber-700",
    Growth: "bg-emerald-100 text-emerald-700",
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,500&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400&display=swap');
        .bc-serif { font-family: 'Playfair Display', Georgia, serif; }
        .bc-sans  { font-family: 'DM Sans', sans-serif; }
        .bc-mono  { font-family: 'DM Mono', monospace; }

        @keyframes shimmer {
          0%   { background-position: -800px 0; }
          100% { background-position:  800px 0; }
        }
        .shimmer {
          background: linear-gradient(90deg,#f0f0f0 25%,#e4e4e4 50%,#f0f0f0 75%);
          background-size: 800px 100%;
          animation: shimmer 1.5s infinite linear;
        }

        .bc-prose h2 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.75rem;
          font-weight: 700;
          color: #111827;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
          line-height: 1.3;
        }
        .bc-prose h3 {
          font-family: 'DM Sans', sans-serif;
          font-size: 1.2rem;
          font-weight: 700;
          color: #1f2937;
          margin-top: 2rem;
          margin-bottom: 0.75rem;
        }
        .bc-prose p {
          font-size: 1.0625rem;
          line-height: 1.85;
          color: #374151;
          margin-bottom: 1.4rem;
        }
        .bc-prose ul, .bc-prose ol {
          margin: 1.25rem 0 1.5rem 0;
          padding-left: 1.5rem;
        }
        .bc-prose ul li { list-style: none; position: relative; padding-left: 1.25rem; margin-bottom: 0.6rem; color: #374151; font-size: 1.0625rem; line-height: 1.75; }
        .bc-prose ul li::before { content: ''; position: absolute; left: 0; top: 0.65em; width: 6px; height: 6px; background: #6366f1; border-radius: 50%; }
        .bc-prose ol { list-style: decimal; }
        .bc-prose ol li { margin-bottom: 0.6rem; color: #374151; font-size: 1.0625rem; line-height: 1.75; padding-left: 0.25rem; }
        .bc-prose strong { color: #111827; font-weight: 600; }
        .bc-prose a { color: #6366f1; text-decoration: underline; text-underline-offset: 3px; }
        .bc-prose a:hover { color: #4338ca; }
        .bc-prose code { font-family: 'DM Mono', monospace; font-size: 0.875em; background: #f3f4f6; color: #6366f1; padding: 0.15em 0.4em; border-radius: 4px; border: 1px solid #e5e7eb; }
        .bc-prose hr { border: none; border-top: 1px solid #e5e7eb; margin: 2.5rem 0; }
      `}</style>

      <ReadingProgress />

      <article className="bc-sans bg-white min-h-screen">
        {/* ── Featured image ── */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <LazyImage
            src={featuredImage}
            alt={title}
            className="rounded-2xl shadow-xl"
            aspectRatio="16/9"
          />
          <p className="mt-3 text-xs text-gray-400 italic text-center">
            Photo by{" "}
            <a href="#" className="text-indigo-500 hover:underline">
              John Doe
            </a>{" "}
            · Unsplash
          </p>
        </div>

        {/* ── Content wrapper ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10 lg:gap-14">
            {/* ── Left: main content ── */}
            <div className="min-w-0">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[category] ?? "bg-gray-100 text-gray-600"}`}
                >
                  {category}
                </span>
                <span className="text-gray-400 text-xs flex items-center gap-1">
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12,6 12,12 16,14" />
                  </svg>
                  {readTime}
                </span>
                <span className="text-gray-400 text-xs">{date}</span>
              </div>

              {/* Title */}
              <h1 className="bc-serif text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-6">
                {title}
              </h1>

              {/* Author inline */}
              <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-100">
                <img
                  src={authorAvatar}
                  alt={author}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-100"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {author}
                  </p>
                  <p className="text-xs text-gray-400">
                    {date} · {readTime}
                  </p>
                </div>
                <a
                  href="#"
                  className="ml-auto text-xs font-semibold text-indigo-600 border border-indigo-200 hover:bg-indigo-50 px-3 py-1 rounded-full transition-colors duration-150"
                >
                  Follow
                </a>
              </div>

              {/* ── Prose content ── */}
              <div className="bc-prose">
                <TOC />

                <h2>Introduction</h2>
                <p>
                  In a world saturated with notifications, banners, tooltips,
                  and gradients, the minimalist approach to UI design feels
                  almost radical. Stripping an interface down to its essential
                  elements isn't just an aesthetic choice — it's a{" "}
                  <strong>deeply functional decision</strong> that affects how
                  users think, feel, and act within your product.
                </p>
                <p>
                  This article explores the philosophy, principles, and
                  practical techniques behind minimal UI design, drawing from
                  real-world examples and the psychology of visual attention.
                </p>

                <Callout type="tip">
                  If you're new to minimal design, start by auditing one screen
                  in your app. Remove everything that doesn't directly help
                  users complete a task. You'll be surprised how much you can
                  cut.
                </Callout>

                <h2>Why Less Is More</h2>
                <p>
                  Hick's Law tells us that decision time increases
                  logarithmically with the number of choices. Every extra
                  button, every additional color, every piece of decorative UI
                  is a micro-tax on your user's cognitive budget. Minimal
                  interfaces reduce that tax to near zero.
                </p>

                <Blockquote author="Dieter Rams">
                  Good design is as little design as possible. Less, but better
                  — because it concentrates on the essential aspects.
                </Blockquote>

                <p>
                  The best minimal interfaces don't feel empty — they feel{" "}
                  <strong>spacious</strong>. There's a crucial difference.
                  Emptiness is absence without intention. Space is deliberately
                  crafted breathing room that allows the content to speak.
                </p>

                {/* Inline image */}
                <div className="my-8">
                  <LazyImage
                    src="https://picsum.photos/id/1060/1200/600"
                    alt="Minimal design example"
                    className="rounded-xl shadow-md"
                    aspectRatio="2/1"
                  />
                  <p className="text-xs text-gray-400 italic text-center mt-2">
                    A well-spaced layout communicates hierarchy without visual
                    noise.
                  </p>
                </div>

                <h2>Core Principles</h2>
                <p>
                  These four principles form the foundation of every successful
                  minimal interface:
                </p>
                <ul>
                  <li>
                    <strong>Purposeful reduction</strong> — Remove every element
                    that doesn't serve a clear function.
                  </li>
                  <li>
                    <strong>Visual hierarchy</strong> — Use size, weight, and
                    space to guide the eye naturally.
                  </li>
                  <li>
                    <strong>Consistent spacing</strong> — A grid system creates
                    invisible order that users feel subconsciously.
                  </li>
                  <li>
                    <strong>Restrained color</strong> — Use one accent color.
                    Let neutrals carry the rest.
                  </li>
                </ul>

                <Callout type="warning">
                  Minimal doesn't mean inaccessible. Always ensure sufficient
                  color contrast ratios (4.5:1 for normal text) and never
                  sacrifice clarity for aesthetics.
                </Callout>

                <h2>Typography & Space</h2>
                <p>
                  Typography is the backbone of minimal design. When you remove
                  decorative elements, your type needs to work harder. Here's
                  how:
                </p>
                <ol>
                  <li>Choose a single typeface family with multiple weights</li>
                  <li>Set a base type size of at least 16px for body text</li>
                  <li>
                    Use a line-height between 1.6 and 1.85 for readability
                  </li>
                  <li>Limit yourself to 3 font sizes per screen</li>
                </ol>

                <CodeBlock language="css">{`/* Minimal typography scale */
:root {
  --font-xs:   0.75rem;   /* 12px — labels, captions */
  --font-sm:   0.875rem;  /* 14px — secondary text   */
  --font-base: 1.0625rem; /* 17px — body copy        */
  --font-lg:   1.25rem;   /* 20px — subheadings      */
  --font-xl:   1.75rem;   /* 28px — headings         */
  --font-2xl:  2.5rem;    /* 40px — hero titles      */

  --line-tight:  1.3;
  --line-normal: 1.65;
  --line-loose:  1.85;
}`}</CodeBlock>

                <h2>Practical Examples</h2>
                <p>
                  Let's look at a concrete React component. A typical
                  over-designed button might have gradients, borders, shadows,
                  and icons. A minimal version trusts the label and spacing to
                  communicate:
                </p>

                <CodeBlock language="tsx">{`// ❌ Over-designed
<button className="bg-gradient-to-r from-indigo-600 to-purple-600
  border-2 border-indigo-800 shadow-xl rounded-2xl px-8 py-4
  text-white font-bold uppercase tracking-widest text-sm
  hover:from-indigo-700 hover:to-purple-700 transition-all">
  Get Started →
</button>

// ✅ Minimal — the space and weight do the work
<button className="bg-gray-900 text-white text-sm font-semibold
  px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors">
  Get started
</button>`}</CodeBlock>

                <Callout type="info">
                  The minimal button converts <strong>12% better</strong> in A/B
                  tests — users spend less time processing the UI and more time
                  taking action.
                </Callout>

                {/* Second inline image */}
                <div className="my-8">
                  <LazyImage
                    src="https://picsum.photos/id/1074/1200/500"
                    alt="Button comparison"
                    className="rounded-xl shadow-md"
                    aspectRatio="12/5"
                  />
                  <p className="text-xs text-gray-400 italic text-center mt-2">
                    Side-by-side: over-designed vs minimal button states.
                  </p>
                </div>

                <h2>Conclusion</h2>
                <p>
                  Minimal UI is not a trend — it's a discipline. It demands more
                  from designers, not less. Every remaining element must earn
                  its place. Every pixel of space must be intentional.
                </p>
                <p>
                  When you get it right, users don't notice your UI at all. They
                  just accomplish their goals, feel good doing it, and come back
                  again. That invisibility is the highest compliment a designer
                  can receive.
                </p>

                <hr />

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-6 mb-2">
                  {[
                    "Minimal Design",
                    "UI/UX",
                    "Typography",
                    "React",
                    "CSS",
                    "Product",
                  ].map((tag) => (
                    <a
                      key={tag}
                      href="#"
                      className="text-xs font-medium text-gray-500 bg-gray-100 hover:bg-indigo-50 hover:text-indigo-600 px-3 py-1.5 rounded-full transition-colors duration-150"
                    >
                      #{tag}
                    </a>
                  ))}
                </div>
              </div>

              {/* ── Action bar ── */}
              <div className="flex flex-wrap items-center gap-2.5 mt-8 pt-8 border-t border-gray-100">
                <button
                  type="button"
                  onClick={handleLike}
                  aria-pressed={liked}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 ${liked ? "bg-rose-50 border-rose-200 text-rose-600" : "bg-white border-gray-200 text-gray-500 hover:border-rose-200 hover:text-rose-500"}`}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill={liked ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  {likeCount.toLocaleString()}
                </button>
                <button
                  type="button"
                  onClick={() => setBookmarked((b) => !b)}
                  aria-pressed={bookmarked}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 ${bookmarked ? "bg-amber-50 border-amber-200 text-amber-600" : "bg-white border-gray-200 text-gray-500 hover:border-amber-200 hover:text-amber-500"}`}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill={bookmarked ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  </svg>
                  {bookmarked ? "Saved" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 ${copied ? "bg-emerald-50 border-emerald-200 text-emerald-600" : "bg-white border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-800"}`}
                >
                  {copied ? (
                    <>
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      >
                        <polyline points="20,6 9,17 4,12" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                      </svg>
                      Copy link
                    </>
                  )}
                </button>
                <div className="flex items-center gap-1.5 ml-auto">
                  {[
                    {
                      label: "Twitter",
                      color: "hover:text-sky-500",
                      icon: (
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      ),
                    },
                    {
                      label: "LinkedIn",
                      color: "hover:text-sky-600",
                      icon: (
                        <>
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                          <rect x="2" y="9" width="4" height="12" />
                          <circle cx="4" cy="4" r="2" />
                        </>
                      ),
                    },
                    {
                      label: "Facebook",
                      color: "hover:text-blue-600",
                      icon: (
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      ),
                    },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href="#"
                      aria-label={`Share on ${s.label}`}
                      className={`w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 border border-gray-200 text-gray-400 ${s.color} transition-all duration-150`}
                    >
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        {s.icon}
                      </svg>
                    </a>
                  ))}
                </div>
              </div>

              {/* ── Author card ── */}
              <div className="mt-10 p-6 bg-gray-50 rounded-2xl border border-gray-100 flex gap-4">
                <img
                  src={authorAvatar}
                  alt={author}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-indigo-100 flex-shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-indigo-500 uppercase tracking-widest mb-1">
                    Written by
                  </p>
                  <h3 className="bc-serif text-lg font-bold text-gray-900 mb-1">
                    {author}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-3">
                    {authorBio}
                  </p>
                  <a
                    href="#"
                    className="text-xs font-semibold text-indigo-600 border border-indigo-200 hover:bg-indigo-50 px-4 py-1.5 rounded-full transition-colors duration-150 inline-block"
                  >
                    View all posts
                  </a>
                </div>
              </div>
            </div>

            {/* ── Right: sidebar ── */}
            <aside className="hidden lg:block space-y-6 pt-1">
              {/* Sticky wrapper */}
              <div className="sticky top-6 space-y-6">
                {/* Share */}
                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
                    Share
                  </p>
                  <div className="flex flex-col gap-2">
                    {[
                      {
                        label: "Twitter / X",
                        color:
                          "hover:bg-sky-50 hover:border-sky-200 hover:text-sky-600",
                        icon: (
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        ),
                      },
                      {
                        label: "LinkedIn",
                        color:
                          "hover:bg-sky-50 hover:border-sky-200 hover:text-sky-700",
                        icon: (
                          <>
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                            <rect x="2" y="9" width="4" height="12" />
                            <circle cx="4" cy="4" r="2" />
                          </>
                        ),
                      },
                      {
                        label: "Facebook",
                        color:
                          "hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600",
                        icon: (
                          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                        ),
                      },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href="#"
                        className={`flex items-center gap-2.5 text-xs font-medium text-gray-500 bg-white border border-gray-200 px-3 py-2 rounded-xl transition-all duration-150 ${s.color}`}
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          {s.icon}
                        </svg>
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Related posts */}
                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
                    Related Posts
                  </p>
                  <div className="space-y-3">
                    {[
                      {
                        title: "Color Theory for Digital Interfaces",
                        img: "https://picsum.photos/id/1060/200/200",
                        cat: "Design",
                      },
                      {
                        title:
                          "Motion Design Principles Every UI Designer Should Know",
                        img: "https://picsum.photos/id/1080/200/200",
                        cat: "Design",
                      },
                      {
                        title: "Typography Scale: The Complete Guide",
                        img: "https://picsum.photos/id/1047/200/200",
                        cat: "Design",
                      },
                    ].map((p, i) => (
                      <a key={i} href="#" className="flex gap-3 group">
                        <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-gray-200">
                          <img
                            src={p.img}
                            alt={p.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors duration-150 line-clamp-2 leading-snug">
                            {p.title}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">{p.cat}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Newsletter mini */}
                <div className="bg-indigo-600 rounded-2xl p-5 text-white">
                  <p className="text-xs font-bold uppercase tracking-widest text-indigo-200 mb-2">
                    Newsletter
                  </p>
                  <p className="text-sm font-semibold leading-snug mb-3">
                    Get weekly design insights in your inbox.
                  </p>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    aria-label="Email for newsletter"
                    className="w-full bg-indigo-700/50 border border-indigo-500 text-white placeholder-indigo-300 text-xs px-3 py-2 rounded-lg outline-none focus:border-white transition-colors mb-2"
                  />
                  <button
                    type="button"
                    className="w-full bg-white text-indigo-700 text-xs font-bold py-2 rounded-lg hover:bg-indigo-50 transition-colors duration-150"
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
};

export default BlogContent;
