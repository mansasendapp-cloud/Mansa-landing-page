// personal.tsx — MansaSend Personal Page
// Sections: Hero → App Showcase → Social Finance & Daily Utilities → Download CTA

import type { MetaFunction } from "react-router";
import { useTranslation } from "react-i18next";
import Navbar from "~/components/layout/Navbar";
import Footer from "~/components/layout/Footer";
import { useScrollAnimation } from "~/lib/useScrollAnimation";

export const meta: MetaFunction = () => [
  { title: "Personal — MansaSend" },
  { name: "description", content: "Experience social finance, rapid-transact QR payments, and a centralized hub for daily utility bills with MansaSend Personal." },
];

const PERSONAL_FEATURES = [
  { title_key: "chat", desc_key: "chat_desc", badge: "Social Finance", icon: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" },
  { title_key: "split", desc_key: "split_desc", badge: "Social Finance", icon: "M9 12h6m-6 4h6M5 5l14 14" },
  { title_key: "qr", desc_key: "qr_desc", badge: "Rapid Transact", icon: "M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h6v6h-6z" },
  { title_key: "airtime", desc_key: "airtime_desc", badge: "Daily Utility", icon: "M12 2v4m-4 0h8M8 6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V8a2 2 0 00-2-2H8z" },
  { title_key: "bills", desc_key: "bills_desc", badge: "Daily Utility", icon: "M9 14h6m-6-4h6M5 5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2H5z" },
  { title_key: "subs", desc_key: "subs_desc", badge: "Daily Utility", icon: "M2 8a2 2 0 012-2h16a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8zM7 20l5-4 5 4" },
];

export default function Personal() {
  useScrollAnimation();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 ms-gradient-hero overflow-hidden">
        <div className="absolute inset-0 ms-chevron-pattern-white pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#1c75bc]/20 border border-[#1c75bc]/30 rounded-full px-4 py-1.5 mb-6">
                <span className="text-xs font-bold text-[#2d8fd4] uppercase tracking-wide">{t('personal.hero.tag')}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5" dangerouslySetInnerHTML={{ __html: t('personal.hero.title') }} />
              <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-md">{t('personal.hero.desc')}</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#download" className="ms-btn-primary px-8 py-4">{t('personal.hero.tag')}</a>
                <a href="#features" className="ms-btn-outline px-8 py-4 !border-white/30 !text-white hover:!bg-white/10">See Features</a>
              </div>
            </div>

            {/* Pillars Pills */}
            <div className="hidden lg:flex flex-col gap-3 animate-slide-right">
              {[
                { icon: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z", title_key: "social", sub_key: "social_sub" },
                { icon: "M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h6v6h-6z", title_key: "rapid", sub_key: "rapid_sub" },
                { icon: "M9 14h6m-6-4h6M5 5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2H5z", title_key: "daily", sub_key: "daily_sub" }
              ].map(({ icon, title_key, sub_key }) => (
                <div key={title_key} className="flex items-center gap-4 bg-white/8 border border-white/10 rounded-2xl px-5 py-4 backdrop-blur-sm hover:bg-white/12 transition-all duration-200">
                  <div className="w-8 h-8 text-white flex-shrink-0">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d={icon} /></svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{t(`personal.pillars.${title_key}`)}</p>
                    <p className="text-xs text-gray-400">{t(`personal.pillars.${sub_key}`)}</p>
                  </div>
                  <svg className="w-4 h-4 text-[#1c75bc] ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── App Showcase (Clean Floating Mockup) ── */}
      <section id="features" className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-10 animate-on-scroll">
            <p className="text-sm font-bold uppercase tracking-widest text-[#1c75bc] mb-3">{t('personal.showcase.tag')}</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03060d]" dangerouslySetInnerHTML={{ __html: t('personal.showcase.title') }} />
          </div>
          <div className="flex justify-center animate-on-scroll">
            <div className="relative max-w-[220px] md:max-w-[260px] w-full animate-float">
              <div className="absolute inset-0 -z-10 scale-90 blur-3xl bg-[#1c75bc]/25 rounded-full" />
              <img src="/images/app-screens/app-homepage.png" alt="MansaSend Frontstage App Interface" className="relative w-full h-auto drop-shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Social Finance & Utilities Grid ── */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <p className="text-sm font-bold uppercase tracking-widest text-[#1c75bc] mb-3">{t('personal.features.tag')}</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03060d]" dangerouslySetInnerHTML={{ __html: t('personal.features.title') }} />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PERSONAL_FEATURES.map(({ title_key, desc_key, badge, icon }, i) => (
              <div key={title_key} className="animate-on-scroll group p-6 rounded-2xl border border-gray-100 bg-white hover:border-[#1c75bc]/25 hover:shadow-lg transition-all duration-300" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="w-11 h-11 rounded-xl bg-[#1c75bc]/10 text-[#1c75bc] flex items-center justify-center mb-4 group-hover:bg-[#1c75bc] group-hover:text-white transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d={icon} /></svg>
                </div>
                <h3 className="text-base font-extrabold text-[#03060d] mb-2">{t(`personal.features.${title_key}`)}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{t(`personal.features.${desc_key}`)}</p>
                <span className="inline-block text-[10px] font-bold text-[#1c75bc] bg-[#1c75bc]/10 rounded-full px-3 py-1">{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Download CTA ── */}
      <section id="download" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center animate-on-scroll">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03060d] mb-4">{t('personal.cta.title')}</h2>
          <p className="text-gray-500 mb-8">{t('personal.cta.desc')}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="#" className="ms-btn-primary px-8 py-4 text-base">Download for Android</a>
            <a href="#" className="ms-btn-outline px-8 py-4 text-base">Download for iOS</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}