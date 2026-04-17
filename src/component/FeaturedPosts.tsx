import React from "react";

interface Post {
  id: number;
  category: string;
  title: string;
  description: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

const posts: Post[] = [
  {
    id: 1,
    category: "Design",
    title: "The Art of Minimal UI: Less Is More",
    description: "Discover how stripping away visual noise leads to more powerful, focused user experiences that convert and delight.",
    author: "Sarah Chen",
    date: "Mar 4, 2026",
    readTime: "5 min",
    image: "https://picsum.photos/id/1018/800/600",
  },
  {
    id: 3,
    category: "Product",
    title: "From Idea to Launch: A Founder's Honest Playbook",
    description: "What nobody tells you about shipping your first product — the pivots, the failures, and the breakthroughs.",
    author: "Maya Patel",
    date: "Feb 20, 2026",
    readTime: "6 min",
    image: "https://picsum.photos/id/1019/800/600",
  },
  {
    id: 4,
    category: "Growth",
    title: "Content Strategy That Drives Compounding Traffic",
    description: "How to build a content flywheel that grows while you sleep — tactics from 0 to 100k monthly readers.",
    author: "Leo Nakamura",
    date: "Feb 14, 2026",
    readTime: "7 min",
    image: "https://picsum.photos/id/1043/800/600",
  },
  {
    id: 5,
    category: "Design",
    title: "Color Theory for Digital Interfaces in 2026",
    description: "A deep dive into how color psychology shapes user behavior and how to wield it intentionally in your product.",
    author: "Aria Bloom",
    date: "Feb 8, 2026",
    readTime: "4 min",
    image: "https://picsum.photos/id/1060/800/600",
  },
  {
    id: 6,
    category: "Engineering",
    title: "Building Real-Time Features Without the Complexity",
    description: "WebSockets, SSE, or polling? We break down the tradeoffs so you can ship live features without the headache.",
    author: "Dan Rivers",
    date: "Jan 30, 2026",
    readTime: "9 min",
    image: "https://picsum.photos/id/1074/800/600",
  },
];

const categoryStyles: Record<string, string> = {
  Design:      "bg-violet-100 text-violet-700",
  Engineering: "bg-sky-100 text-sky-700",
  Product:     "bg-amber-100 text-amber-700",
  Growth:      "bg-emerald-100 text-emerald-700",
};

const PostCard: React.FC<{ post: Post; large?: boolean }> = ({ post, large }) => (
  <a
    href="/blog-details/pp"
    className={`group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${large ? "md:col-span-2 md:flex-row" : ""}`}
  >
    {/* Image */}
    <div className={`relative overflow-hidden bg-gray-100 flex-shrink-0 ${large ? "md:w-1/2 h-56 md:h-auto" : "h-48 sm:h-52"}`}>
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${categoryStyles[post.category]}`}>
        {post.category}
      </span>
    </div>

    {/* Content */}
    <div className={`flex flex-col justify-between p-5 ${large ? "md:p-8" : ""}`}>
      <div>
        <h3 className={`font-bold text-gray-900 leading-snug mb-2 group-hover:text-indigo-600 transition-colors duration-200 ${large ? "text-2xl md:text-3xl mb-3" : "text-lg"}`}
          style={{ fontFamily: "Georgia, serif" }}>
          {post.title}
        </h3>
        <p className={`text-gray-500 leading-relaxed ${large ? "text-base" : "text-sm line-clamp-2"}`}>
          {post.description}
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-bold flex-shrink-0">
            {post.author.split(" ").map((n) => n[0]).join("")}
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-700 leading-none">{post.author}</p>
            <p className="text-xs text-gray-400 mt-0.5">{post.date}</p>
          </div>
        </div>
        <span className="text-xs text-gray-400 font-mono">{post.readTime} read</span>
      </div>
    </div>
  </a>
);

const FeaturedPosts: React.FC = () => {
  const [featured, ...rest] = posts;

  return (
    <>
      <style>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>

      <section className="bg-gray-50 py-16 sm:py-20" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-1">Must Read</p>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900" style={{ fontFamily: "Georgia, serif" }}>
                Featured Posts
              </h2>
            </div>
            <a
              href="/blog"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors duration-150"
            >
              View all
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/>
              </svg>
            </a>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Large featured card spans 2 cols */}
            <PostCard post={featured} large />

            {/* Remaining 5 cards */}
            {rest.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          {/* Mobile "view all" */}
          <div className="sm:hidden mt-8 text-center">
            <a
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors duration-150"
            >
              View all posts
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/>
              </svg>
            </a>
          </div>

        </div>
      </section>
    </>
  );
};

export default FeaturedPosts;