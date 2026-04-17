import React, { useState, useEffect, useRef, useCallback } from "react";

type Status = "idle" | "loading" | "success" | "error";

const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  // FIX 5: store timeout ref to prevent stacking & enable cleanup
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // FIX 1: clear timeout on unmount to prevent setState on unmounted component
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const isValidEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  // FIX 5: guard against repeated clicks by checking status === loading
  const handleSubmit = useCallback(() => {
    if (status === "loading") return;
    setErrorMsg("");

    if (!email.trim()) { setErrorMsg("Please enter your email."); return; }
    if (!isValidEmail(email)) { setErrorMsg("Enter a valid email address."); return; }

    setStatus("loading");

    // FIX 1 + FIX 5: store ref so we can cancel if unmounted
    timeoutRef.current = setTimeout(() => {
      // FIX 3: simulate both success and error paths
      const success = Math.random() > 0.1; // 90% success for demo
      if (success) {
        setStatus("success");
        // FIX 4: reset email after success
        setEmail("");
      } else {
        setStatus("error");
        setErrorMsg("Something went wrong. Please try again.");
      }
    }, 1800);
  }, [email, status]);

  // FIX 2: correctly typed as KeyboardEvent<HTMLInputElement>
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSubmit();
  };

  const handleRetry = () => {
    setStatus("idle");
    setErrorMsg("");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@400;500;600&display=swap');
        .nl-serif { font-family: 'Playfair Display', Georgia, serif; }
        .nl-sans  { font-family: 'DM Sans', sans-serif; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.85); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50%       { transform: translateY(-10px) rotate(2deg); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) rotate(3deg); }
          50%       { transform: translateY(-14px) rotate(-3deg); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }

        .anim-1 { animation: fadeUp 0.6s 0.1s both ease-out; }
        .anim-2 { animation: fadeUp 0.6s 0.22s both ease-out; }
        .anim-3 { animation: fadeUp 0.6s 0.34s both ease-out; }
        .anim-4 { animation: fadeUp 0.6s 0.46s both ease-out; }
        .anim-success { animation: scaleIn 0.5s ease both; }

        .float-1 { animation: float  5s ease-in-out infinite; }
        .float-2 { animation: float2 6.5s ease-in-out infinite; }
        .float-3 { animation: float3 4s ease-in-out infinite; }

        .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          display: inline-block;
          flex-shrink: 0;
        }

        .nl-input:focus { outline: none; }
        .nl-btn {
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
        }
        .nl-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(99,102,241,0.35);
        }
        .nl-btn:active:not(:disabled) { transform: scale(0.97); }
      `}</style>

      <section className="nl-sans relative overflow-hidden bg-gray-950 py-24 sm:py-32">

        {/* FIX 8: aria-hidden on all decorative elements */}
        <div aria-hidden="true" className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-indigo-600/20 blur-3xl pointer-events-none" />
        <div aria-hidden="true" className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-violet-600/20 blur-3xl pointer-events-none" />
        <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-40 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none" />

        {/* Floating decorative cards — FIX 8: aria-hidden */}
        <div aria-hidden="true" className="float-1 absolute top-12 left-8 sm:left-16 hidden sm:block pointer-events-none">
          <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-xl px-4 py-3 text-white/60 text-xs">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="font-semibold text-white/80">New post published</span>
            </div>
            <p className="text-white/40">The Art of Minimal UI...</p>
          </div>
        </div>

        <div aria-hidden="true" className="float-2 absolute bottom-16 right-8 sm:right-16 hidden sm:block pointer-events-none">
          <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-xl px-4 py-3 text-xs">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                {[1011, 1012, 1013].map((id) => (
                  <img key={id} src={`https://picsum.photos/id/${id}/40/40`} className="w-6 h-6 rounded-full ring-1 ring-gray-900 object-cover" alt="" />
                ))}
              </div>
              <span className="text-white/60">+2.4k readers</span>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="float-3 absolute top-1/2 right-4 sm:right-32 -translate-y-1/2 hidden lg:block pointer-events-none">
          <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-3 text-center">
            <p className="text-2xl font-black text-indigo-300">48+</p>
            <p className="text-xs text-indigo-400/70">weekly posts</p>
          </div>
        </div>

        {/* Main content */}
        <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">

          <div className="anim-1 inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            Weekly Newsletter
          </div>

          <h2 className="anim-2 nl-serif text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
            Stay in the{" "}
            <span className="italic text-indigo-400">loop.</span>
          </h2>

          <p className="anim-3 text-gray-400 text-base sm:text-lg leading-relaxed mb-10 max-w-md mx-auto">
            Get the best articles, tutorials, and insights from top writers — delivered to your inbox every week. No spam, ever.
          </p>

          {/* Success state */}
          {status === "success" ? (
            <div className="anim-success flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20,6 9,17 4,12" />
                </svg>
              </div>
              <div>
                <p className="text-white font-bold text-lg nl-serif">You're subscribed!</p>
                <p className="text-gray-400 text-sm mt-1">Check your inbox for a confirmation email.</p>
              </div>
            </div>
          ) : (
            <div className="anim-4">
              {/* Input row */}
              <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-0 bg-white/5 border rounded-2xl p-2 sm:p-1.5 sm:pl-5 transition-all duration-200 ${
                errorMsg ? "border-rose-500/50" : "border-white/10 focus-within:border-indigo-500/50"
              }`}>
                <div aria-hidden="true" className="hidden sm:flex items-center pr-3 text-gray-500 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                </div>

                {/* FIX 6: added aria-label for accessibility */}
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrorMsg(""); if (status === "error") setStatus("idle"); }}
                  onKeyDown={handleKeyDown}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  aria-invalid={!!errorMsg}
                  aria-describedby={errorMsg ? "nl-error" : undefined}
                  disabled={status === "loading"}
                  className="nl-input flex-1 bg-transparent text-white placeholder-gray-500 text-sm py-3 sm:py-2 px-4 sm:px-0 rounded-xl sm:rounded-none border border-white/10 sm:border-0 disabled:opacity-50"
                />

                {/* FIX 7: added type="button" explicitly */}
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={status === "loading"}
                  className="nl-btn bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold px-6 py-3 rounded-xl flex items-center justify-center gap-2 whitespace-nowrap flex-shrink-0"
                >
                  {status === "loading" ? (
                    <>
                      <span className="spinner" />
                      Subscribing...
                    </>
                  ) : (
                    <>
                      Subscribe
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/>
                      </svg>
                    </>
                  )}
                </button>
              </div>

              {/* FIX 3: error state UI — shown for both validation and network errors */}
              {errorMsg && (
                <div id="nl-error" role="alert" className="mt-2.5 flex items-center gap-2 justify-center">
                  <p className="text-rose-400 text-xs flex items-center gap-1.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                    </svg>
                    {errorMsg}
                  </p>
                  {status === "error" && (
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="text-xs text-indigo-400 hover:text-indigo-300 underline underline-offset-2 transition-colors"
                    >
                      Try again
                    </button>
                  )}
                </div>
              )}

              {/* Trust signals */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-6 text-gray-500 text-xs">
                <span className="flex items-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  No spam
                </span>
                <span aria-hidden="true" className="w-1 h-1 rounded-full bg-gray-700" />
                <span className="flex items-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="9,11 12,14 22,4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                  Unsubscribe anytime
                </span>
                <span aria-hidden="true" className="w-1 h-1 rounded-full bg-gray-700" />
                <span className="flex items-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                  12.4k readers
                </span>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default NewsletterSection;