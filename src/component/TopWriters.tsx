import React from "react";

interface Author {
  id: number;
  name: string;
  role: string;
  totalPosts: number;
  followers: number;
  avatar: string;
  category: string;
  categoryColor: string;
}

const authors: Author[] = [
  { id: 1, name: "Sarah Chen",    role: "UI/UX Designer",      totalPosts: 48, followers: 12400, avatar: "https://picsum.photos/id/1011/200/200", category: "Design",      categoryColor: "bg-violet-100 text-violet-700" },
  { id: 2, name: "James Orwell",  role: "Senior Engineer",     totalPosts: 61, followers: 9800,  avatar: "https://picsum.photos/id/1012/200/200", category: "Engineering", categoryColor: "bg-sky-100 text-sky-700"    },
  { id: 3, name: "Maya Patel",    role: "Product Lead",        totalPosts: 35, followers: 15200, avatar: "https://picsum.photos/id/1013/200/200", category: "Product",     categoryColor: "bg-amber-100 text-amber-700" },
  { id: 4, name: "Leo Nakamura",  role: "Growth Strategist",   totalPosts: 42, followers: 8300,  avatar: "https://picsum.photos/id/1014/200/200", category: "Growth",      categoryColor: "bg-emerald-100 text-emerald-700" },
  { id: 5, name: "Aria Bloom",    role: "Brand Designer",      totalPosts: 29, followers: 11000, avatar: "https://picsum.photos/id/1016/200/200", category: "Design",      categoryColor: "bg-violet-100 text-violet-700" },
  { id: 6, name: "Dan Rivers",    role: "Full Stack Dev",      totalPosts: 54, followers: 7600,  avatar: "https://picsum.photos/id/1025/200/200", category: "Engineering", categoryColor: "bg-sky-100 text-sky-700"    },
];

const formatCount = (n: number) => n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);

const AuthorCard: React.FC<{ author: Author; rank: number }> = ({ author, rank }) => (
  <a
    href="#"
    className="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
  >
    {/* Rank */}
    <span className="text-xs font-black text-gray-200 w-5 text-center flex-shrink-0 group-hover:text-indigo-300 transition-colors duration-200">
      {String(rank).padStart(2, "0")}
    </span>

    {/* Avatar */}
    <div className="relative flex-shrink-0">
      <img
        src={author.avatar}
        alt={author.name}
        className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow group-hover:ring-indigo-200 transition-all duration-300"
      />
      {rank <= 3 && (
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full flex items-center justify-center shadow-sm">
          <svg width="8" height="8" viewBox="0 0 24 24" fill="white"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        </span>
      )}
    </div>

    {/* Info */}
    <div className="flex-1 min-w-0">
      <h3 className="text-sm font-bold text-gray-900 leading-none mb-1 truncate group-hover:text-indigo-600 transition-colors duration-200"
        style={{ fontFamily: "Georgia, serif" }}>
        {author.name}
      </h3>
      <p className="text-xs text-gray-400 truncate mb-2">{author.role}</p>
      <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full ${author.categoryColor}`}>
        {author.category}
      </span>
    </div>

    {/* Stats */}
    <div className="flex-shrink-0 text-right">
      <p className="text-sm font-black text-gray-900">{author.totalPosts}</p>
      <p className="text-xs text-gray-400 leading-none">posts</p>
      <div className="mt-1.5 flex items-center gap-1 justify-end text-gray-400">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        <span className="text-xs font-medium">{formatCount(author.followers)}</span>
      </div>
    </div>
  </a>
);

const TopWriters: React.FC = () => {
  const top3 = authors.slice(0, 3);
  const rest = authors.slice(3);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');
      `}</style>

      <section className="bg-gray-50 py-16 sm:py-20" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-1">Community</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900" style={{ fontFamily: "Georgia, serif" }}>
                Top Writers
              </h2>
            </div>
            <a href="#" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors duration-150">
              View all
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/>
              </svg>
            </a>
          </div>

          {/* Top 3 podium */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
            {top3.map((author, i) => (
                <a
                key={author.id}
                href="#"
                className={`group relative rounded-2xl overflow-hidden flex flex-col items-center text-center p-6 border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                  i === 0
                    ? "bg-gradient-to-b from-amber-50 to-white border-amber-200 shadow-md"
                    : "bg-white border-gray-100 shadow-sm"
                }`}
              >
                {/* Crown for #1 */}
                {i === 0 && (
                  <div className="absolute top-3 right-3 w-7 h-7 bg-amber-400 rounded-full flex items-center justify-center shadow">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="white"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  </div>
                )}

                {/* Rank badge */}
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black mb-4 ${
                  i === 0 ? "bg-amber-400 text-white" : i === 1 ? "bg-gray-200 text-gray-600" : "bg-orange-200 text-orange-700"
                }`}>
                  {i + 1}
                </div>

                {/* Avatar */}
                <div className="relative mb-3">
                  <img
                    src={author.avatar}
                    alt={author.name}
                    className={`w-20 h-20 rounded-full object-cover ring-4 shadow-md transition-all duration-300 group-hover:scale-105 ${
                      i === 0 ? "ring-amber-300" : "ring-gray-100"
                    }`}
                  />
                </div>

                {/* Name & role */}
                <h3 className="font-bold text-gray-900 text-base leading-tight mb-0.5 group-hover:text-indigo-600 transition-colors duration-200"
                  style={{ fontFamily: "Georgia, serif" }}>
                  {author.name}
                </h3>
                <p className="text-xs text-gray-400 mb-3">{author.role}</p>
                <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-4 ${author.categoryColor}`}>
                  {author.category}
                </span>

                {/* Stats row */}
                <div className="flex items-center gap-4 w-full justify-center pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-base font-black text-gray-900">{author.totalPosts}</p>
                    <p className="text-xs text-gray-400">Posts</p>
                  </div>
                  <div className="w-px h-8 bg-gray-100" />
                  <div>
                    <p className="text-base font-black text-gray-900">{formatCount(author.followers)}</p>
                    <p className="text-xs text-gray-400">Followers</p>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Remaining authors — compact list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {rest.map((author, i) => (
              <AuthorCard key={author.id} author={author} rank={i + 4} />
            ))}
          </div>

          {/* Mobile view all */}
          <div className="sm:hidden mt-8 text-center">
            <a href="#" className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">
              View all writers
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

export default TopWriters;