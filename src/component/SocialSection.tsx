import React, { useState } from "react";

interface SocialPlatform {
  id: string;
  name: string;
  handle: string;
  followers: string;
  description: string;
  color: string;
  hoverBg: string;
  textColor: string;
  borderColor: string;
  icon: React.ReactNode;
}

const platforms: SocialPlatform[] = [
  {
    id: "facebook",
    name: "Facebook",
    handle: "fb.com/acmeblog",
    followers: "24.8K",
    description: "Join our community for daily discussions, polls, and behind-the-scenes content.",
    color: "from-blue-600 to-blue-700",
    hoverBg: "group-hover:bg-blue-600",
    textColor: "text-blue-600",
    borderColor: "group-hover:border-blue-600",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    id: "twitter",
    name: "Twitter / X",
    handle: "@acmeblog",
    followers: "18.2K",
    description: "Hot takes, threads, and real-time updates. Join the conversation every day.",
    color: "from-gray-900 to-black",
    hoverBg: "group-hover:bg-gray-900",
    textColor: "text-gray-900",
    borderColor: "group-hover:border-gray-900",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "acme-blog",
    followers: "31.5K",
    description: "Professional insights, career advice, and industry news for modern builders.",
    color: "from-sky-600 to-sky-700",
    hoverBg: "group-hover:bg-sky-600",
    textColor: "text-sky-600",
    borderColor: "group-hover:border-sky-600",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "Acme Blog",
    followers: "9.4K",
    description: "In-depth tutorials, interviews with top creators, and weekly video essays.",
    color: "from-red-600 to-red-700",
    hoverBg: "group-hover:bg-red-600",
    textColor: "text-red-600",
    borderColor: "group-hover:border-red-600",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
];

const SocialCard: React.FC<{ platform: SocialPlatform }> = ({ platform }) => {
  const [followed, setFollowed] = useState(false);

  return (
    <div className={`group relative bg-white border-2 border-gray-100 ${platform.borderColor} rounded-2xl p-6 flex flex-col gap-5 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden`}>

      {/* Decorative bg circle */}
      <div className={`absolute -top-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br ${platform.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />

      {/* Top row: icon + followers */}
      <div className="flex items-start justify-between relative z-10">
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${platform.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
          {platform.icon}
        </div>
        <div className="text-right">
          <p className={`text-2xl font-black ${platform.textColor}`}>{platform.followers}</p>
          <p className="text-xs text-gray-400 font-medium">Followers</p>
        </div>
      </div>

      {/* Name + handle */}
      <div className="relative z-10">
        <h3 className="text-lg font-bold text-gray-900 leading-none mb-1" style={{ fontFamily: "Georgia, serif" }}>
          {platform.name}
        </h3>
        <p className="text-xs text-gray-400 font-mono">{platform.handle}</p>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-500 leading-relaxed relative z-10 flex-1">
        {platform.description}
      </p>

      {/* Follow button */}
      <button
        type="button"
        onClick={() => setFollowed((f) => !f)}
        className={`relative z-10 w-full py-2.5 rounded-xl text-sm font-semibold border-2 transition-all duration-200 flex items-center justify-center gap-2 ${
          followed
            ? `border-gray-200 text-gray-400 bg-gray-50 hover:border-red-200 hover:text-red-400 hover:bg-red-50`
            : `bg-gradient-to-r ${platform.color} text-white border-transparent hover:opacity-90 shadow-sm`
        }`}
      >
        {followed ? (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20,6 9,17 4,12"/>
            </svg>
            Following
          </>
        ) : (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Follow
          </>
        )}
      </button>
    </div>
  );
};

const SocialSection: React.FC = () => {
  const totalFollowers = "83.9K";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap');
      `}</style>

      <section className="bg-gray-50 py-16 sm:py-20" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-2">Connect With Us</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3" style={{ fontFamily: "Georgia, serif" }}>
              Follow Our Journey
            </h2>
            <p className="text-gray-400 text-base max-w-md mx-auto leading-relaxed">
              Join <span className="font-semibold text-gray-700">{totalFollowers} followers</span> across all platforms and never miss a story.
            </p>
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {platforms.map((platform) => (
              <SocialCard key={platform.id} platform={platform} />
            ))}
          </div>

          {/* Bottom total bar */}
          <div className="mt-10 bg-white border border-gray-100 rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1011, 1012, 1013, 1014].map((id) => (
                  <img
                    key={id}
                    src={`https://picsum.photos/id/${id}/40/40`}
                    alt=""
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full ring-2 ring-white object-cover"
                  />
                ))}
              </div>
              <p className="text-sm text-gray-500">
                <span className="font-bold text-gray-900">{totalFollowers}</span> people follow us across all platforms
              </p>
            </div>
            <div className="flex items-center gap-3">
              {platforms.map((p) => (
                <a
                  key={p.id}
                  href="#"
                  aria-label={`Follow on ${p.name}`}
                  className={`w-9 h-9 rounded-full bg-gradient-to-br ${p.color} flex items-center justify-center text-white hover:scale-110 hover:shadow-md transition-all duration-200`}
                >
                  <span className="w-4 h-4">{p.icon}</span>
                </a>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default SocialSection;