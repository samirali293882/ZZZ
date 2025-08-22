"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted cookies
    const hasAcceptedCookies = localStorage.getItem('cookies-accepted');
    if (!hasAcceptedCookies) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookies-accepted', 'true');
    setIsVisible(false);
  };

  const declineCookies = () => {
    localStorage.setItem('cookies-accepted', 'false');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-2 sm:p-3">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-md bg-gradient-to-r from-slate-900/95 via-blue-900/95 to-purple-900/95 backdrop-blur-xl border border-white/10 shadow-xl scale-75">
          {/* Background effects matching your site */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10 animate-pulse" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]" />

          <div className="relative p-3 sm:p-4">
            <button
              onClick={declineCookies}
              className="absolute top-2 right-2 text-white/60 hover:text-white transition-colors"
              aria-label="Close cookie banner"
            >
              <X size={16} />
            </button>

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                    <span className="text-xs">🍪</span>
                  </div>
                  <h3 className="text-sm font-semibold text-white">
                    Cookie Preferences
                  </h3>
                </div>

                <p className="text-xs text-neutral-300 leading-relaxed max-w-2xl">
                  We use cookies to enhance your browsing experience, provide personalized content, and analyze our traffic.
                  By accepting, you consent to our use of cookies for analytics and marketing purposes.
                  <span className="block mt-1">
                    <a
                      href="/privacy-policy"
                      className="text-blue-400 hover:text-blue-300 transition-colors underline"
                    >
                      Learn more about our privacy practices
                    </a>
                  </span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 lg:shrink-0">
                <button
                  onClick={declineCookies}
                  className="px-3 py-1.5 text-xs font-medium text-white border border-white/20 rounded-md hover:bg-white/10 transition-all duration-200 hover:border-white/30"
                >
                  Decline
                </button>
                <button
                  onClick={acceptCookies}
                  className="px-3 py-1.5 text-xs font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-md hover:from-blue-500 hover:to-purple-500 transition-all duration-200 shadow-md hover:shadow-blue-500/25"
                >
                  Accept All Cookies
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
