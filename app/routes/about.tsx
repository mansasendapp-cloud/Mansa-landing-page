// about.tsx — MansaSend About Us Page
// Sections: Hero Header → Mission Statement → Values & Pillars → Community Image

import type { MetaFunction } from "react-router";
import { useTranslation } from "react-i18next";
import Navbar from "~/components/layout/Navbar";
import Footer from "~/components/layout/Footer";
import { useScrollAnimation } from "~/lib/useScrollAnimation";

export const meta: MetaFunction = () => [
  { title: "About Us — MansaSend" },
  { name: "description", content: "Learn about MansaSend's mission to transform financial landscapes in Guinea and Africa." },
];

export default function About() {
  useScrollAnimation();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── Hero Header ── */}
      <section className="relative py-24 md:py-32 bg-[#f8fafc] border-b border-gray-100 overflow-hidden">
        <div className="absolute inset-0 ms-chevron-pattern-white opacity-20 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#03060d] tracking-tight">
            {t('about.hero.title')}
          </h1>
          <p 
            className="mt-6 text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed"
            dangerouslySetInnerHTML={{ __html: t('about.hero.desc') }} 
          />
        </div>
      </section>

      {/* ── Large Hero Image ── */}
      <section className="relative -mt-12 md:-mt-16 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <img 
            src="/images/about-hero.png" 
            alt="MansaSend HQ and African vision" 
            className="w-full h-64 md:h-96 lg:h-[480px] object-cover rounded-2xl shadow-sm" 
          />
        </div>
      </section>

      {/* ── Mission & Strategy ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 animate-on-scroll">
          <div className="text-center">
            <h2 
              className="text-3xl sm:text-4xl font-extrabold text-[#03060d] mb-4"
              dangerouslySetInnerHTML={{ __html: t('about.mission.title') }} 
            />
            <div className="h-1 w-16 bg-[#1c75bc] mx-auto rounded-full"></div>
          </div>
          <div className="space-y-6 text-gray-600 text-base sm:text-lg leading-relaxed">
            <p dangerouslySetInnerHTML={{ __html: t('about.mission.p1') }} />
            <p dangerouslySetInnerHTML={{ __html: t('about.mission.p2') }} />
          </div>
        </div>
      </section>

      {/* ── Core Values / Pillars ── */}
      <section className="py-16 md:py-24 bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Pillar 1: Innovation */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 text-center animate-on-scroll border border-gray-100">
              <div className="w-16 h-16 mx-auto bg-[#1c75bc]/10 rounded-2xl flex items-center justify-center text-[#1c75bc] mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 5v2m-6 0v-2M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12v6a2 2 0 002 2h10a2 2 0 002-2v-6" />
                </svg>
              </div>
              <h3 className="text-xl font-extrabold text-[#03060d] mb-3">{t('about.pillars.innovation')}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{t('about.pillars.innovation_desc')}</p>
            </div>

            {/* Pillar 2: Community */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 text-center animate-on-scroll border border-gray-100">
              <div className="w-16 h-16 mx-auto bg-[#1c75bc]/10 rounded-2xl flex items-center justify-center text-[#1c75bc] mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
              <h3 className="text-xl font-extrabold text-[#03060d] mb-3">{t('about.pillars.community')}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{t('about.pillars.community_desc')}</p>
            </div>

            {/* Pillar 3: Entrepreneurship */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 text-center animate-on-scroll border border-gray-100">
              <div className="w-16 h-16 mx-auto bg-[#1c75bc]/10 rounded-2xl flex items-center justify-center text-[#1c75bc] mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 7h-4V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM10 5h4v2h-4V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-extrabold text-[#03060d] mb-3">{t('about.pillars.entrepreneurship')}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{t('about.pillars.entrepreneurship_desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Team & Community Image ── */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 animate-on-scroll">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-[#03060d]">{t('about.synergy.title')}</h2>
            <p className="text-gray-500 mt-2">{t('about.synergy.desc')}</p>
          </div>
          <img 
            src="/images/about-community.png" 
            alt="MansaSend team and community members collaborating" 
            className="w-full h-72 md:h-[420px] object-cover rounded-2xl shadow-sm" 
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}