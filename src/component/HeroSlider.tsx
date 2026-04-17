import React, { useState, useEffect, useRef } from "react";

interface BlogPost {
  id: number;
  category: string;
  title: string;
  description: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

const posts: BlogPost[] = [
  {
    id: 1,
    category: "Design",
    title: "The Art of Minimal UI: Less Is More in Modern Interfaces",
    description: "Discover how stripping away visual noise can lead to more powerful, focused user experiences that convert and delight.",
    author: "Sarah Chen",
    date: "Mar 4, 2026",
    readTime: "5 min read",
    image: "https://picsum.photos/id/1018/1600/900",
  },
  {
    id: 2,
    category: "Engineering",
    title: "TypeScript Patterns That Will Change How You Write React",
    description: "Advanced generic patterns, discriminated unions, and type-safe hooks that make your codebase bulletproof.",
    author: "James Orwell",
    date: "Feb 28, 2026",
    readTime: "8 min read",
    image: "https://picsum.photos/id/1015/1600/900",
  },
  {
    id: 3,
    category: "Product",
    title: "From Idea to Launch: A Founder's Honest Playbook",
    description: "What nobody tells you about shipping your first product — the pivots, the failures, and the breakthroughs.",
    author: "Maya Patel",
    date: "Feb 20, 2026",
    readTime: "6 min read",
    image: "https://picsum.photos/id/1019/1600/900",
  },
  {
    id: 4,
    category: "Growth",
    title: "Content Strategy That Actually Drives Compounding Traffic",
    description: "How to build a content flywheel that grows while you sleep — proven tactics from 0 to 100k monthly readers.",
    author: "Leo Nakamura",
    date: "Feb 14, 2026",
    readTime: "7 min read",
    image: "https://picsum.photos/id/1043/1600/900",
  },
];

const categoryColors: Record<string, string> = {
  Design:      "bg-violet-500/80 text-white",
  Engineering: "bg-sky-500/80 text-white",
  Product:     "bg-amber-500/80 text-white",
  Growth:      "bg-emerald-500/80 text-white",
};

const HeroFeatured: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [contentKey, setContentKey] = useState(0);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef<number | null>(null);

  const startProgress = () => {
    setProgress(0);
    if (progressRef.current) clearInterval(progressRef.current);
    progressRef.current = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(progressRef.current!); return 100; }
        return p + 0.4;
      });
    }, 25);
  };

  const navigate = (idx: number) => {
    if (animating || idx === current) return;
    setAnimating(true);
    setCurrent(idx);
    setContentKey((k) => k + 1);
    startProgress();
    setTimeout(() => setAnimating(false), 700);
  };

  const next = () => navigate((current + 1) % posts.length);
  const prev = () => navigate(current === 0 ? posts.length - 1 : current - 1);

  useEffect(() => {
    startProgress();
    const t = setInterval(next, 6000);
    return () => { clearInterval(t); if (progressRef.current) clearInterval(progressRef.current); };
  }, [current]);

  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
    touchStartX.current = null;
  };

  const post = posts[current];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap');
        .hero-serif { font-family: 'Playfair Display', Georgia, serif; }
        .hero-sans  { font-family: 'DM Sans', sans-serif; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes kenBurns {
          from { transform: scale(1.08); }
          to   { transform: scale(1); }
        }

        .anim-bg    { animation: fadeIn 0.8s ease both; }
        .anim-kb    { animation: kenBurns 8s ease-out forwards; }
        .anim-1     { animation: fadeUp 0.7s 0.1s ease both; }
        .anim-2     { animation: fadeUp 0.7s 0.22s ease both; }
        .anim-3     { animation: fadeUp 0.7s 0.34s ease both; }
        .anim-4     { animation: fadeUp 0.7s 0.46s ease both; }
        .anim-5     { animation: fadeUp 0.7s 0.56s ease both; }

        .read-btn {
          position: relative;
          overflow: hidden;
          transition: color 0.25s;
        }
        .read-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: white;
          transform: translateX(-101%);
          transition: transform 0.3s cubic-bezier(0.76,0,0.24,1);
          z-index: 0;
        }
        .read-btn:hover::before { transform: translateX(0); }
        .read-btn:hover { color: #111; }
        .read-btn span { position: relative; z-index: 1; }

        .thumb-item {
          transition: opacity 0.3s, transform 0.3s;
        }
        .thumb-item:hover { opacity: 1 !important; transform: scale(1.03); }
      `}</style>

      <section
        className="hero-sans relative w-full overflow-hidden"
        style={{ height: "100svh", minHeight: "560px", maxHeight: "860px" }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Background images — crossfade */}
        {posts.map((p, i) => (
          <div
            key={p.id}
            className={`absolute inset-0 transition-opacity duration-700 ${i === current ? "opacity-100 anim-bg" : "opacity-0"}`}
          >
            <img
              src={p.image}
              alt=""
              className={`w-full h-full object-cover ${i === current ? "anim-kb" : ""}`}
            />
          </div>
        ))}

        {/* Dark gradient overlay — bottom-heavy for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 z-10" />

        {/* Top bar — label + arrows */}
        <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 sm:px-10 max-w-7xl mx-auto pt-6">
          <div className="flex items-center gap-2">
            <div className="w-1 h-5 bg-white rounded-full" />
            <span className="text-white/70 text-xs tracking-[0.2em] uppercase font-semibold">Featured</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={prev} className="w-9 h-9 rounded-full border border-white/30 bg-white/10 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-150">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15,18 9,12 15,6"/></svg>
            </button>
            <button onClick={next} className="w-9 h-9 rounded-full border border-white/30 bg-white/10 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-150">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9,18 15,12 9,6"/></svg>
            </button>
          </div>
        </div>

        {/* Main content — bottom left */}
        <div className="absolute bottom-0 left-0 right-0 z-20 px-6 sm:px-10  pb-6 sm:pb-10 max-w-7xl mx-auto">
          <div className="max-w-3xl" key={contentKey}>

            {/* Category badge */}
            <span className={`anim-1 inline-block text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm mb-4 ${categoryColors[post.category]}`}>
              {post.category}
            </span>

            {/* Title */}
            <h1 className="anim-2 hero-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-4 drop-shadow-lg">
              {post.title}
            </h1>

            {/* Description */}
            <p className="anim-3 text-white/75 text-sm sm:text-base leading-relaxed mb-6 max-w-xl">
              {post.description}
            </p>

            {/* Author + CTA row */}
            <div className="anim-4 flex flex-wrap items-center gap-4 mb-8">
              {/* Author */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white text-xs font-bold">
                  {post.author.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-white text-xs font-semibold leading-none mb-0.5">{post.author}</p>
                  <p className="text-white/50 text-xs">{post.date} · {post.readTime}</p>
                </div>
              </div>

              {/* Divider */}
              <div className="w-px h-8 bg-white/20 hidden sm:block" />

              {/* Read more button */}
              <a href="blog-details/pp" className="read-btn inline-flex items-center gap-2 border border-white text-white text-xs font-semibold px-5 py-2.5 rounded-full">
                <span className="flex items-center gap-2">
                  Read Full Story
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/>
                  </svg>
                </span>
              </a>
            </div>

            {/* Thumbnail strip + progress */}
            <div className="anim-5">
              {/* Progress bar */}
              <div className="h-px bg-white/20 rounded-full overflow-hidden mb-4 max-w-sm">
                <div className="h-full bg-white rounded-full transition-none" style={{ width: `${progress}%` }} />
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
                {posts.map((p, i) => (
                  <button
                    key={p.id}
                    onClick={() => navigate(i)}
                    className={`thumb-item flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                      i === current ? "border-white opacity-100 shadow-lg" : "border-transparent opacity-50"
                    }`}
                    style={{ width: "80px", height: "52px" }}
                  >
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Slide counter — bottom right */}
        <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 lg:right-16 z-20 text-white/40 text-xs font-mono">
          <span className="text-white font-bold text-sm">{String(current + 1).padStart(2, "0")}</span>
          <span className="mx-1">/</span>
          {String(posts.length).padStart(2, "0")}
        </div>
      </section>
    </>
  );
};

export default HeroFeatured;