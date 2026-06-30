// home.tsx — MansaSend Landing Page (Home)
// Sections: Mobile Hero → Desktop Hero → Stats → Features → How It Works → App Download → Testimonials → CTA → Bulk Transfers → Coming Soon

import type { MetaFunction } from "react-router";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "~/components/layout/Navbar";
import Footer from "~/components/layout/Footer";
import { useScrollAnimation } from "~/lib/useScrollAnimation";

export const meta: MetaFunction = () => [
  { title: "MansaSend — Simple Payments for Everyone" },
  { name: "description", content: "MansaSend provides a secure, fast, and user-friendly digital payment solution through QR technology and mobile money integration in Guinea." },
];

// ── Stats Configuration ──
const STATS = [
  { end: 100000, label: "downloads", formatter: (val: number) => `${Math.floor(val / 1000)}K+` },
  { end: 99.9, label: "uptime", formatter: (val: number) => `${val.toFixed(1)}%` },
  { end: 3, label: "speed", formatter: (val: number) => `< ${Math.floor(val)}s` },
  { end: 5, label: "rating", formatter: (val: number) => `${Math.floor(val)}★` },
];

// ── Custom Hooks ──
function useInView(ref: React.RefObject<HTMLElement>) {
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold: 0.4 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return isInView;
}

function useCountUp(end: number, duration: number, inView: boolean) {
  const [count, setCount] = useState(0);
  const startTime = useRef<number | null>(null);
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    if (!inView) {
      setCount(0);
      startTime.current = null;
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      return;
    }
    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const progress = Math.min((timestamp - startTime.current) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentCount = easeOut * end;
      setCount(currentCount);
      if (progress < 1) {
        animationFrameId.current = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };
    animationFrameId.current = requestAnimationFrame(animate);
    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      startTime.current = null;
    };
  }, [inView, end, duration]);

  return count;
}

// ── Data Arrays ──
const FEATURES = [
  { icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8H2a2 2 0 00-2 2v10a2 2 0 002 2h3.5M20 8h-2.5"/><rect x="5" y="4" width="14" height="14" rx="2" strokeWidth={1.8}/><path d="M9 9h6M9 12h3" strokeLinecap="round" strokeWidth={1.5}/></svg>), title_key: "qr", desc_key: "qr_desc" },
  { icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 7v5l3 3"/></svg>), title_key: "mom", desc_key: "mom_desc" },
  { icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>), title_key: "sec", desc_key: "sec_desc" },
  { icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/></svg>), title_key: "inst", desc_key: "inst_desc" },
  { icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>), title_key: "bill", desc_key: "bill_desc" },
  { icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>), title_key: "biz", desc_key: "biz_desc" },
];

const STEPS = [
  { num: "01", title_key: "step1", desc_key: "step1_desc", screen: "/images/app-screens/app-homepage.png", alt: "MansaSend sign up screen" },
  { num: "02", title_key: "step2", desc_key: "step2_desc", screen: "/images/app-screens/signup.png", alt: "MansaSend linking accounts with mobile money" },
  { num: "03", title_key: "step3", desc_key: "step3_desc", screen: "/images/app-screens/receive-qr.png", alt: "MansaSend receive money QR code screen" },
  { num: "04", title_key: "step4", desc_key: "step4_desc", screen: "/images/app-screens/scan-qr.png", alt: "MansaSend QR code scanner screen" },
];

const BULK_STEPS = [
  { caption: "Upload a list of accounts or add recipients one after the other.", screen: "/images/bulk-screens/upload-csv.png", alt: "MansaSend choose entry method screen with CSV upload and manual entry" },
  { caption: "Review the list and validate each recipient before sending.", screen: "/images/bulk-screens/review-validate.png", alt: "MansaSend bulk batch review screen showing recipient validation statuses" },
  { caption: "Enter your PIN and the transfer completes instantly.", screen: "/images/bulk-screens/transfer-complete.png", alt: "MansaSend transfer complete screen with successful batch summary" },
];

const TESTIMONIALS = [
  { name: "Aminata D.", role: "Market Seller, Conakry", quote_key: "user1", initial: "A" },
  { name: "Ibrahima K.", role: "Moto Taxi Driver", quote_key: "user2", initial: "I" },
  { name: "Fatoumata B.", role: "Restaurant Owner", quote_key: "user3", initial: "F" },
];

function FloatingBubbles() {
  const bubbles = useRef(
    Array.from({ length: 22 }, (_, i) => ({
      id: i,
      x: 2 + Math.random() * 94,
      y: 5 + Math.random() * 85,
      size: 22 + Math.random() * 58,
      delay: Math.random() * 4,
      duration: 2.2 + Math.random() * 2,
      lifecycle: 2.5 + Math.random() * 3,
      amplitude: 12 + Math.random() * 24,
      direction: Math.random() > 0.5 ? 1 : -1,
      shimmerDelay: Math.random() * 2
    }))
  );

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <style>{`
        @keyframes bobbleUp{0%,100%{transform:translateY(0px)}50%{transform:translateY(calc(-1 * var(--amp)))}}
        @keyframes bobbleDown{0%,100%{transform:translateY(0px)}50%{transform:translateY(var(--amp))}}
        @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
        @keyframes bubblePulse{0%{opacity:0;transform:scale(0.5)}20%{opacity:1;transform:scale(1)}80%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(0.5)}}
      `}</style>
      {bubbles.current.map(b => (
        <div
          key={b.id}
          style={{
            position: "absolute",
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            borderRadius: "50%",
            background: `linear-gradient(120deg, rgba(28,117,188,0.45) 0%, rgba(100,180,255,0.85) 40%, rgba(28,117,188,0.35) 60%, rgba(160,210,255,0.75) 80%, rgba(28,117,188,0.45) 100%)`,
            backgroundSize: "200% 100%",
            boxShadow: `inset 0 0 ${b.size * 0.4}px rgba(100,180,255,0.7), 0 4px ${b.size * 0.4}px rgba(28,117,188,0.3)`,
            border: "1.5px solid rgba(28,117,188,0.5)",
            "--amp": `${b.amplitude}px`,
            animation: [
              `${b.direction === 1 ? "bobbleUp" : "bobbleDown"} ${b.duration}s ${b.delay}s ease-in-out infinite`,
              `shimmer 2.8s ${b.shimmerDelay}s linear infinite`,
              `bubblePulse ${b.lifecycle}s ${b.delay}s ease-in-out infinite`
            ].join(", ")
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  useScrollAnimation();
  const { t } = useTranslation();
  const statsRef = useRef<HTMLDivElement>(null);
  const stepsScrollRef = useRef<HTMLDivElement>(null);
  const bulkScrollRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ── Mobile Hero ── */}
      <section className="relative overflow-hidden md:hidden ms-chevron-pattern-white" style={{ minHeight: '100svh', backgroundColor: '#03060d' }}>
        <img src="/images/hero-flyer.png" alt="MansaSend app preview" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: '24% center' }} />
        <div className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-[#03060d]/80 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#03060d] to-transparent pointer-events-none" />
        <div className="relative z-10 min-h-screen flex flex-col justify-between px-5 pt-28 pb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-white leading-[1.08] mb-4 animate-fade-up" style={{ textShadow: '0 2px 16px rgba(3,6,13,0.95), 0 0 40px rgba(3,6,13,0.8)' }}>{t('home.hero.mobile')}</h1>
            <p className="text-base font-bold text-white leading-relaxed mb-5 animate-fade-up delay-100" style={{ textShadow: '0 1px 12px rgba(3,6,13,0.95), 0 0 30px rgba(3,6,13,0.9)' }}>{t('home.hero.desc')}</p>
            <p className="text-xl font-extrabold text-white/60 mb-7 tracking-wider animate-fade-up delay-200" style={{ textShadow: '0 1px 12px rgba(3,6,13,0.95)' }}>{t('home.hero.action')}</p>
            <div className="flex flex-col gap-3 animate-fade-up delay-300">
              <a href="#download" className="ms-btn-primary text-base px-8 py-4 text-center animate-pulse-glow">{t('home.hero.cta_download')}</a>
              <a href="/about" className="ms-btn-outline text-base px-8 py-4 text-center !border-white/30 !text-white hover:!bg-white/10">{t('home.hero.cta_learn')}</a>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 animate-fade-in delay-500">
            <span className="text-xs text-white/40 font-medium">Scroll to explore</span>
            <div className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center p-1">
              <div className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Desktop Hero ── */}
      <section className="relative ms-gradient-hero overflow-hidden hidden md:block">
        <div className="absolute inset-0 ms-chevron-pattern-white pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#1c75bc]/15 blur-[100px] pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 lg:pt-28 pb-16 lg:pb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#1c75bc]/20 border border-[#1c75bc]/30 rounded-full px-4 py-1.5 mb-6 animate-fade-in">
                <span className="w-2 h-2 rounded-full bg-[#1c75bc] animate-pulse" />
                <span className="text-xs font-semibold text-[#2d8fd4] tracking-wide uppercase">{t('home.hero.tag')}</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] mb-6 animate-fade-up" dangerouslySetInnerHTML={{ __html: t('home.hero.desktop') }} />
              <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-md animate-fade-up delay-100">{t('home.hero.desc')}</p>
              <p className="text-2xl font-extrabold text-white/60 mb-8 tracking-wider animate-fade-up delay-200">{t('home.hero.action')}</p>
              <div className="flex gap-3 animate-fade-up delay-300">
                <a href="#download" className="ms-btn-primary text-base px-8 py-4 animate-pulse-glow">{t('home.hero.cta_download')}</a>
                <a href="/about" className="ms-btn-outline text-base px-8 py-4 !border-white/30 !text-white hover:!bg-white/10">{t('home.hero.cta_learn')}</a>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative animate-float max-w-[480px] w-full">
                <div className="absolute inset-0 scale-75 blur-3xl bg-[#1c75bc]/30 rounded-full" />
                <img src="/images/hero-flyer.png" alt="MansaSend users holding the app and a Fast Transfer flyer" className="relative w-full h-auto drop-shadow-2xl" />
              </div>
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-500">
            <span className="text-xs text-white/40 font-medium">Scroll to explore</span>
            <div className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center p-1">
              <div className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats with Animated Counter ── */}
      <section ref={statsRef} className="py-12 bg-[#1c75bc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map(({ end, label, formatter }) => {
              const count = useCountUp(end, 2000, statsInView);
              return (
                <div key={label} className="text-center animate-on-scroll">
                  <div className="text-3xl md:text-4xl font-extrabold text-white mb-1">{formatter(count)}</div>
                  <div className="text-sm text-white/70 font-medium">{t(`home.stats.${label}`)}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Features Section ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <p className="text-sm font-bold uppercase tracking-widest text-[#1c75bc] mb-3">{t('home.features.tag')}</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03060d] mb-4" dangerouslySetInnerHTML={{ __html: t('home.features.title') }} />
            <p className="text-gray-500 max-w-lg mx-auto">{t('home.features.desc')}</p>
          </div>
          <div className="md:hidden space-y-10">
            <div className="flex justify-center"><img src="/images/feature-boy.png" alt="MansaSend user paying with the app" className="w-full max-w-xs h-auto" /></div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-8">
              {FEATURES.map(({ icon, title_key, desc_key }, i) => (
                <div key={title_key} className="animate-on-scroll" style={{ transitionDelay: `${i * 60}ms` }}>
                  <div className="w-9 h-9 text-[#1c75bc] flex items-center justify-center mb-2">{icon}</div>
                  <h3 className="text-sm font-extrabold text-[#03060d] mb-1">{t(`home.features.${title_key}`)}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{t(`home.features.${desc_key}`)}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden md:grid grid-cols-[1fr_500px_1fr] xl:grid-cols-[1fr_560px_1fr] gap-x-8 items-stretch">
            <div className="flex flex-col justify-between">
              {FEATURES.slice(0, 3).map(({ icon, title_key, desc_key }, i) => (
                <div key={title_key} className="animate-on-scroll flex flex-col items-end text-right" style={{ transitionDelay: `${i * 80}ms` }}>
                  <div className="w-9 h-9 text-[#1c75bc] flex items-center justify-center mb-2 ml-auto">{icon}</div>
                  <h3 className="text-sm font-extrabold text-[#03060d] mb-1">{t(`home.features.${title_key}`)}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed max-w-[160px]">{t(`home.features.${desc_key}`)}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-center items-center animate-on-scroll"><img src="/images/feature-boy.png" alt="MansaSend user" className="w-full h-auto" /></div>
            <div className="flex flex-col justify-between">
              {FEATURES.slice(3, 6).map(({ icon, title_key, desc_key }, i) => (
                <div key={title_key} className="animate-on-scroll flex flex-col items-start text-left" style={{ transitionDelay: `${(i + 3) * 80}ms` }}>
                  <div className="w-9 h-9 text-[#1c75bc] flex items-center justify-center mb-2">{icon}</div>
                  <h3 className="text-sm font-extrabold text-[#03060d] mb-1">{t(`home.features.${title_key}`)}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed max-w-[160px]">{t(`home.features.${desc_key}`)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-24 bg-[#03060d] ms-chevron-pattern-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#1c75bc]/20 blur-[80px] pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <p className="text-sm font-bold uppercase tracking-widest text-[#1c75bc] mb-3">{t('home.steps.tag')}</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4" dangerouslySetInnerHTML={{ __html: t('home.steps.title') }} />
          </div>
          <div ref={stepsScrollRef} className="flex md:grid md:grid-cols-4 gap-5 md:gap-6 overflow-x-auto md:overflow-visible pb-4 md:pb-0 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 snap-x snap-mandatory scrollbar-hide">
            {STEPS.map(({ num, title_key, desc_key, screen, alt }, i) => (
              <div key={num} className="animate-on-scroll relative flex-shrink-0 w-[88vw] sm:w-[48vw] md:w-auto snap-start" style={{ transitionDelay: `${i * 100}ms` }}>
                {i < STEPS.length - 1 && (<div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-[#1c75bc]/40 to-transparent z-10 -translate-y-1/2" />)}
                <div className="relative z-20 h-full flex flex-col p-5 bg-white/5 border border-white/10 rounded-2xl hover:border-[#1c75bc]/30 hover:bg-white/8 transition-all duration-300">
                  <div className="text-3xl font-extrabold text-[#1c75bc]/30 mb-3">{num}</div>
                  <h3 className="text-sm font-extrabold text-white mb-2">{t(`home.steps.${title_key}`)}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed mb-5 min-h-[3.5rem]">{t(`home.steps.${desc_key}`)}</p>
                  <div className="relative w-full max-w-[230px] mx-auto mt-auto">
                    <div className="absolute inset-0 scale-90 blur-2xl bg-[#1c75bc]/25 rounded-[3rem] pointer-events-none" />
                    <img src={screen} alt={alt} className="relative w-full h-auto drop-shadow-2xl" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── App Download ── */}
      <section id="download" className="py-24 bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-[#03060d] ms-chevron-pattern-white rounded-3xl overflow-hidden p-8 md:p-14">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
            <div className="relative grid md:grid-cols-2 gap-10 items-center">
              <div className="animate-on-scroll">
                <p className="text-sm font-bold uppercase tracking-widest text-white/60 mb-3">{t('home.download.tag')}</p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4" dangerouslySetInnerHTML={{ __html: t('home.download.title') }} />
                <p className="text-white/80 mb-8 leading-relaxed">{t('home.download.desc')}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="#" className="flex items-center gap-3 bg-black hover:bg-gray-900 text-white rounded-2xl px-5 py-3 border border-white/10 transition-all duration-200 min-w-[160px]">
                    <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24" fill="none"><path d="M3.18 23.76c.33.19.71.24 1.08.13l11.37-6.57-2.48-2.48-9.97 8.92z" fill="#EA4335"/><path d="M20.5 10.56l-2.92-1.68L14.78 12l2.8 2.8 2.92-1.68c.83-.48.83-1.27 0-1.76z" fill="#FBBC04"/><path d="M3.18.24C2.85.58 2.66 1.1 2.66 1.8v20.4c0 .69.19 1.21.52 1.56l.08.07L14.4 12.13v-.24L3.26.17l-.08.07z" fill="#4285F4"/><path d="M14.78 12l2.8-2.8-11.4-6.57c-.37-.21-.75-.24-1.08-.07L14.78 12z" fill="#34A853"/></svg>
                    <div><div className="text-[10px] text-gray-400 leading-none mb-0.5">GET IT ON</div><div className="text-sm font-bold leading-none">Google Play</div></div>
                  </a>
                  <a href="#" className="flex items-center gap-3 bg-black hover:bg-gray-900 text-white rounded-2xl px-5 py-3 border border-white/10 transition-all duration-200 min-w-[160px]">
                    <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24" fill="white"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                    <div><div className="text-[10px] text-gray-400 leading-none mb-0.5">DOWNLOAD ON THE</div><div className="text-sm font-bold leading-none">App Store</div></div>
                  </a>
                </div>
              </div>
              <div className="flex justify-center animate-on-scroll">
                <div className="relative w-full max-w-[200px]">
                  <div className="absolute inset-0 scale-90 blur-2xl bg-white/20 rounded-[3rem] pointer-events-none" />
                  <img src="/images/app-screens/receive-qr.png" alt="MansaSend receive QR code screen" className="relative w-full h-auto drop-shadow-2xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <p className="text-sm font-bold uppercase tracking-widest text-[#1c75bc] mb-3">{t('home.testimonials.tag')}</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03060d]">{t('home.testimonials.title')}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, role, quote_key, initial }, i) => (
              <div key={name} className="animate-on-scroll p-6 rounded-2xl border border-gray-100 bg-[#f8fafc] hover:border-[#1c75bc]/20 hover:shadow-md transition-all duration-300" style={{ transitionDelay: `${i * 80}ms` }}>
                <svg className="w-8 h-8 text-[#1c75bc]/20 mb-4" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                <p className="text-sm text-gray-600 leading-relaxed mb-5 italic">"{t(`home.testimonials.${quote_key}`)}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#1c75bc] flex items-center justify-center text-white text-sm font-extrabold flex-shrink-0">{initial}</div>
                  <div><p className="text-sm font-bold text-[#03060d]">{name}</p><p className="text-xs text-gray-400">{role}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-24 bg-[#03060d] ms-chevron-pattern-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1c75bc]/5 to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 text-center animate-on-scroll">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-5" dangerouslySetInnerHTML={{ __html: t('home.cta.title') }} />
          <p className="text-gray-400 text-lg mb-10">{t('home.cta.desc')}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#download" className="ms-btn-primary text-base px-10 py-4">Get Started Free</a>
            <a href="/contact" className="ms-btn-outline text-base px-10 py-4 !border-white/30 !text-white hover:!bg-white/10">Talk to Us</a>
          </div>
        </div>
      </section>

      {/* ── Bulk Transfer Showcase ── */}
      <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
        <FloatingBubbles />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="relative pt-2 pb-10 animate-on-scroll">
            <div className="relative text-center mb-12 sm:mb-2">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#03060d]" dangerouslySetInnerHTML={{ __html: t('home.bulk.title') }} />
              <p className="text-sm font-bold uppercase tracking-widest text-[#1c75bc] mt-4 mb-4">{t('home.bulk.sub')}</p>
            </div>
            <div ref={bulkScrollRef} className="flex md:grid md:grid-cols-3 gap-5 md:gap-6 overflow-x-auto md:overflow-visible pb-4 md:pb-0 -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 snap-x snap-mandatory scrollbar-hide">
              {BULK_STEPS.map(({ caption, screen, alt }, i) => (
                <div key={screen} className="animate-on-scroll relative flex-shrink-0 w-[80vw] sm:w-[60vw] md:w-auto snap-start" style={{ transitionDelay: `${i * 100}ms` }}>
                  <div className="relative z-20 h-full flex flex-col items-center">
                    <p className="text-center text-sm sm:text-base font-semibold text-gray-600 leading-snug px-2 mb-6 min-h-[3.5rem]">{caption}</p>
                    <div className="relative w-full max-w-[160px] mt-auto">
                      <div className="absolute inset-0 scale-90 blur-2xl bg-[#1c75bc]/10 rounded-[3rem] pointer-events-none" />
                      <img src={screen} alt={alt} className="relative w-full h-auto drop-shadow-2xl" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Coming Soon ── */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-24">
        <FloatingBubbles />
        <div style={{ position: "absolute", inset: 0, backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", background: "rgba(255,255,255,0.35)", zIndex: 1, pointerEvents: "none" }} />
        <div className="relative max-w-lg mx-auto px-6 text-center z-10 animate-on-scroll">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03060d] mb-4" dangerouslySetInnerHTML={{ __html: t('home.coming.title') }} />
          <p className="text-gray-500 text-base text-[15.3px] mb-2 leading-relaxed">{t('home.coming.desc')}</p>
          <div className="relative w-[340px] h-[340px] sm:w-[400px] sm:h-[400px] mx-auto mb-5">
            <div className="absolute inset-0 rounded-full border border-gray-200" />
            <div className="absolute inset-[50px] sm:inset-[60px] rounded-full border border-gray-200" />
            <div className="absolute inset-[100px] sm:inset-[120px] rounded-full border border-gray-200" />
            <div className="absolute inset-0 m-auto w-[160px] h-[160px] rounded-full bg-[#1c75bc]/15 blur-2xl" />
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
              <img src="/images/app-screens/app-store-preview.png" alt="MansaSend on the App Store" className="w-[210px] sm:w-[160px] h-auto drop-shadow-2xl" />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-3">
            <input type="email" placeholder={t('home.coming.placeholder')} className="flex-1 px-5 py-4 rounded-2xl bg-white border border-gray-200 text-[#03060d] placeholder-gray-400 text-sm focus:outline-none focus:border-[#1c75bc]/50 transition-all duration-200 shadow-sm" />
            <button className="ms-btn-primary px-8 py-4 text-sm whitespace-nowrap !rounded-2xl">{t('home.coming.btn')}</button>
          </div>
          <p className="text-gray-400 text-xs">{t('home.coming.note')}</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}