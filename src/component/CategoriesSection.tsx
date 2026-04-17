import React from "react";

interface Category {
  id: number;
  name: string;
  postCount: number;
  image: string;
  color: string;
}

const categories: Category[] = [
  { id: 1, name: "Design",       postCount: 42, image: "https://picsum.photos/id/1018/600/600", color: "from-violet-600/80 to-violet-900/80" },
  { id: 2, name: "Engineering",  postCount: 38, image: "https://picsum.photos/id/1015/600/600", color: "from-sky-600/80 to-sky-900/80"    },
  { id: 3, name: "Product",      postCount: 27, image: "https://picsum.photos/id/1019/600/600", color: "from-amber-500/80 to-amber-900/80" },
  { id: 4, name: "Growth",       postCount: 31, image: "https://picsum.photos/id/1043/600/600", color: "from-emerald-600/80 to-emerald-900/80" },
  { id: 5, name: "Marketing",    postCount: 19, image: "https://picsum.photos/id/1060/600/600", color: "from-rose-500/80 to-rose-900/80"   },
  { id: 6, name: "Productivity", postCount: 24, image: "https://picsum.photos/id/1074/600/600", color: "from-orange-500/80 to-orange-900/80" },
];

const CategoriesSection: React.FC = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');
        .cat-serif { font-family: 'Playfair Display', Georgia, serif; }
        .cat-sans  { font-family: 'DM Sans', sans-serif; }

        .cat-card img {
          transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .cat-card:hover img {
          transform: scale(1.08);
        }
        .cat-card .cat-overlay {
          transition: opacity 0.4s ease;
        }
        .cat-card:hover .cat-overlay {
          opacity: 0.95;
        }
        .cat-card .cat-arrow {
          transition: transform 0.3s ease, opacity 0.3s ease;
          opacity: 0;
          transform: translateX(-6px);
        }
        .cat-card:hover .cat-arrow {
          opacity: 1;
          transform: translateX(0);
        }
        .cat-card .cat-count {
          transition: transform 0.3s ease;
        }
        .cat-card:hover .cat-count {
          transform: translateY(-2px);
        }
      `}</style>

      <section className="cat-sans bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-1">Browse</p>
              <h2 className="cat-serif text-3xl sm:text-4xl font-bold text-gray-900">Popular Categories</h2>
            </div>
            <a
              href="#"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors duration-150"
            >
              All categories
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/>
              </svg>
            </a>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href="#"
                className="cat-card group relative rounded-2xl overflow-hidden cursor-pointer block aspect-[3/4]"
              >
                {/* Background image */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Gradient overlay */}
                <div className={`cat-overlay absolute inset-0 bg-gradient-to-t ${cat.color}`} />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  {/* Post count pill */}
            
                  <div className="cat-count mb-2">
                    <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full border border-white/20">
                      {cat.postCount} posts
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className="cat-serif text-white font-bold text-lg leading-tight mb-1">
                    {cat.name}
                  </h3>

                  {/* Arrow */}
                  <div className="cat-arrow">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/>
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Mobile view all */}
          <div className="sm:hidden mt-8 text-center">
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              All categories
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

export default CategoriesSection;