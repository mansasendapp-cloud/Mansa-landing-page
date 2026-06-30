// Navbar.tsx
// Sticky top nav with MansaSend logo, nav links, mobile hamburger menu.
// Uses scroll-based background opacity for a clean glass effect.

import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { useTranslation } from "react-i18next"; // <--- ADD THIS

// ─── MansaSend SVG Logo ─────────────────────────────────────────────────────
function MansaSendLogo({ white = false }: { white?: boolean }) {
  const textColor = white ? "#ffffff" : "#03060d";
  const accentColor = "#1c75bc";
  return (
    <svg width="140" height="32" viewBox="0 0 140 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="MansaSend">
      <g>
        <path d="M2 28 L2 8 Q2 4 5 4 L9 4 L16 18 L23 4 L27 4 Q30 4 30 8 L30 28" stroke={accentColor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M8 16 L16 24 L24 16" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M10 20 L16 26 L22 20" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.6"/>
      </g>
      <text x="38" y="23" fontFamily="Plus Jakarta Sans, Inter, sans-serif" fontWeight="800" fontSize="17" fill={accentColor}>Mansa</text>
      <text x="88" y="23" fontFamily="Plus Jakarta Sans, Inter, sans-serif" fontWeight="500" fontSize="17" fill={textColor}>Send</text>
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { t } = useTranslation(); // <--- ADD THIS

  // ── Scroll listener ──────────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Close mobile menu on route change ───────────────────────────────────
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // ── Determine if we're on a dark-hero page (home, personal, business) ───
  const darkHeroPages = ["/", "/personal", "/business"];
  const isHeroPage = darkHeroPages.includes(location.pathname);
  const isScrolledOrLight = scrolled || !isHeroPage;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolledOrLight
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center flex-shrink-0">
            <MansaSendLogo white={!isScrolledOrLight} />
          </Link>

          {/* ── Desktop Nav Links ── */}
          <div className="hidden md:flex items-center gap-1">
            <Link
              to="/personal"
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                location.pathname === "/personal"
                  ? "bg-[#1c75bc]/10 text-[#1c75bc]"
                  : isScrolledOrLight
                  ? "text-gray-700 hover:text-[#1c75bc] hover:bg-[#1c75bc]/8"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              {t('nav.personal')}
            </Link>
            <Link
              to="/business"
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                location.pathname === "/business"
                  ? "bg-[#1c75bc]/10 text-[#1c75bc]"
                  : isScrolledOrLight
                  ? "text-gray-700 hover:text-[#1c75bc] hover:bg-[#1c75bc]/8"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              {t('nav.business')}
            </Link>
            <Link
              to="/about"
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                location.pathname === "/about"
                  ? "bg-[#1c75bc]/10 text-[#1c75bc]"
                  : isScrolledOrLight
                  ? "text-gray-700 hover:text-[#1c75bc] hover:bg-[#1c75bc]/8"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              {t('nav.about')}
            </Link>
            <Link
              to="/newsroom"
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                location.pathname === "/newsroom"
                  ? "bg-[#1c75bc]/10 text-[#1c75bc]"
                  : isScrolledOrLight
                  ? "text-gray-700 hover:text-[#1c75bc] hover:bg-[#1c75bc]/8"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              {t('nav.newsroom')}
            </Link>
          </div>

          {/* ── Desktop CTA ── */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#download"
              className={`text-sm font-semibold transition-colors duration-200 ${
                isScrolledOrLight ? "text-[#1c75bc]" : "text-white/90 hover:text-white"
              }`}
            >
              {t('nav.download')}
            </a>
            <Link
              to="/contact"
              className="ms-btn-primary text-sm px-5 py-2.5"
            >
              {t('nav.contact')}
            </Link>
          </div>

          {/* ── Mobile Hamburger ── */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isScrolledOrLight ? "text-gray-700 hover:bg-gray-100" : "text-white hover:bg-white/10"
            }`}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* ── Mobile Drawer ── */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        } bg-white border-t border-gray-100`}
      >
        <div className="px-4 py-4 space-y-1">
          <Link
            to="/personal"
            className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold transition-all ${
              location.pathname === "/personal"
                ? "bg-[#1c75bc] text-white"
                : "text-gray-700 hover:bg-gray-50 hover:text-[#1c75bc]"
            }`}
          >
            {t('nav.personal')}
            <svg className="w-4 h-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <Link
            to="/business"
            className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold transition-all ${
              location.pathname === "/business"
                ? "bg-[#1c75bc] text-white"
                : "text-gray-700 hover:bg-gray-50 hover:text-[#1c75bc]"
            }`}
          >
            {t('nav.business')}
            <svg className="w-4 h-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <Link
            to="/about"
            className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold transition-all ${
              location.pathname === "/about"
                ? "bg-[#1c75bc] text-white"
                : "text-gray-700 hover:bg-gray-50 hover:text-[#1c75bc]"
            }`}
          >
            {t('nav.about')}
            <svg className="w-4 h-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <Link
            to="/newsroom"
            className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold transition-all ${
              location.pathname === "/newsroom"
                ? "bg-[#1c75bc] text-white"
                : "text-gray-700 hover:bg-gray-50 hover:text-[#1c75bc]"
            }`}
          >
            {t('nav.newsroom')}
            <svg className="w-4 h-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>

          {/* ── Mobile Download + Contact ── */}
          <div className="pt-3 pb-2 space-y-2 border-t border-gray-100 mt-2">
            <Link
              to="/contact"
              className="ms-btn-primary w-full text-sm py-3"
            >
              {t('nav.contact')}
            </Link>
            <a
              href="#download"
              className="ms-btn-outline w-full text-sm py-3"
            >
              {t('nav.download')}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}