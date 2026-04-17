import React, { useState } from "react";

const quickLinks = [
  { label: "Home",         href: "#" },
  { label: "About Us",     href: "#" },
  { label: "Write for Us", href: "#" },
  { label: "Advertise",    href: "#" },
  { label: "Contact",      href: "#" },
  { label: "Sitemap",      href: "#" },
];

const categories = [
  { label: "Design",       href: "#", count: 42 },
  { label: "Engineering",  href: "#", count: 61 },
  { label: "Product",      href: "#", count: 35 },
  { label: "Growth",       href: "#", count: 28 },
  { label: "Marketing",    href: "#", count: 19 },
  { label: "Productivity", href: "#", count: 24 },
];

const socials = [
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
    color: "hover:bg-blue-600",
  },
  {
    name: "Twitter / X",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    color: "hover:bg-gray-700",
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    color: "hover:bg-sky-600",
  },
  {
    name: "YouTube",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
    color: "hover:bg-red-600",
  },
];

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleSubscribe = () => {
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');
        .ft-serif { font-family: 'Playfair Display', Georgia, serif; }
        .ft-sans  { font-family: 'DM Sans', sans-serif; }
        .ft-link {
          position: relative;
          display: inline-block;
        }
        .ft-link::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 0;
          height: 1px;
          background: #818cf8;
          transition: width 0.25s ease;
        }
        .ft-link:hover::after { width: 100%; }
      `}</style>

      <footer className="ft-sans bg-gray-950 text-gray-400">

        {/* Top section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

            {/* Brand col */}
            <div className="sm:col-span-2 lg:col-span-1">
              {/* Logo */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="white"/>
                  </svg>
                </div>
                <span className="ft-serif text-white font-bold text-lg">Acme Blog</span>
              </div>
              <p className="text-sm leading-relaxed mb-6 max-w-xs">
                Insights, tutorials, and stories from the world's best writers — delivered fresh every week.
              </p>

              {/* Mini newsletter */}
              <p className="text-xs font-semibold text-gray-300 uppercase tracking-widest mb-3">Newsletter</p>
              {subscribed ? (
                <p className="text-xs text-emerald-400 flex items-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20,6 9,17 4,12"/></svg>
                  You're subscribed!
                </p>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                    placeholder="your@email.com"
                    aria-label="Email for newsletter"
                    className="flex-1 min-w-0 bg-white/5 border border-white/10 focus:border-indigo-500 text-white text-xs px-3 py-2 rounded-lg outline-none placeholder-gray-600 transition-colors duration-150"
                  />
                  <button
                    type="button"
                    onClick={handleSubscribe}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors duration-150 flex-shrink-0"
                  >
                    Join
                  </button>
                </div>
              )}
            </div>

            {/* Quick links */}
            <div>
              <p className="text-xs font-semibold text-gray-300 uppercase tracking-widest mb-5">Quick Links</p>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="ft-link text-sm text-gray-400 hover:text-indigo-400 transition-colors duration-150">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <p className="text-xs font-semibold text-gray-300 uppercase tracking-widest mb-5">Categories</p>
              <ul className="space-y-3">
                {categories.map((cat) => (
                  <li key={cat.label}>
                    <a href={cat.href} className="ft-link text-sm text-gray-400 hover:text-indigo-400 transition-colors duration-150 flex items-center justify-between gap-3 group">
                      <span>{cat.label}</span>
                      <span className="text-xs bg-white/5 group-hover:bg-indigo-500/20 text-gray-500 group-hover:text-indigo-400 px-2 py-0.5 rounded-full transition-colors duration-150 flex-shrink-0">
                        {cat.count}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social + contact */}
            <div>
              <p className="text-xs font-semibold text-gray-300 uppercase tracking-widest mb-5">Follow Us</p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    aria-label={`Follow on ${s.name}`}
                    className={`flex items-center gap-2.5 bg-white/5 border border-white/5 ${s.color} hover:border-transparent hover:text-white text-gray-400 text-xs font-medium px-3 py-2.5 rounded-xl transition-all duration-200`}
                  >
                    {s.icon}
                    <span>{s.name.split(" /")[0]}</span>
                  </a>
                ))}
              </div>

              {/* Contact */}
              <p className="text-xs font-semibold text-gray-300 uppercase tracking-widest mb-3">Contact</p>
              <a href="mailto:hello@acmeblog.com" className="ft-link text-sm text-gray-400 hover:text-indigo-400 transition-colors duration-150">
                hello@acmeblog.com
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5" />

        {/* Bottom bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">

          {/* Copyright */}
          <p className="text-xs text-gray-600 text-center sm:text-left">
            © {currentYear} <span className="text-gray-400 font-medium">Acme Blog</span>. All rights reserved.
          </p>

          {/* Legal links */}
          <div className="flex items-center gap-5 text-xs text-gray-600">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="hover:text-gray-300 transition-colors duration-150">
                {item}
              </a>
            ))}
          </div>

          {/* Back to top */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-indigo-400 transition-colors duration-150 group"
          >
            Back to top
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-y-0.5 transition-transform duration-150">
              <line x1="12" y1="19" x2="12" y2="5"/><polyline points="5,12 12,5 19,12"/>
            </svg>
          </button>
        </div>
      </footer>
    </>
  );
};

export default Footer;