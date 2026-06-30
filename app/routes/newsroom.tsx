// newsroom.tsx — MansaSend Newsroom Page
// Sections: Header → News Grid → Load More

import type { MetaFunction } from "react-router";
import { useTranslation } from "react-i18next";
import Navbar from "~/components/layout/Navbar";
import Footer from "~/components/layout/Footer";
import { useScrollAnimation } from "~/lib/useScrollAnimation";

export const meta: MetaFunction = () => [
  { title: "Newsroom — MansaSend" },
  { name: "description", content: "Read the latest news, updates, and press releases about MansaSend's expansion across Africa." },
];

export default function Newsroom() {
  useScrollAnimation();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── Hero Header ── */}
      <section className="relative py-20 md:py-28 bg-[#f8fafc] border-b border-gray-100 overflow-hidden">
        <div className="absolute inset-0 ms-chevron-pattern-white opacity-20 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#03060d] tracking-tight">
            {t('newsroom.hero.title')}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-500 max-w-2xl mx-auto">
            {t('newsroom.hero.desc')}
          </p>
        </div>
      </section>

      {/* ── News Grid ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
            
            {/* Article 1 */}
            <article className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src="/images/news-onafriq.jpg" alt="MansaSend plugs into Onafriq" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-[#03060d]/80 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">{t('newsroom.card1.tag')}</div>
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-1">
                <time className="text-xs font-medium text-gray-400 mb-3 block">May 15, 2026</time>
                <h3 className="text-lg md:text-xl font-extrabold text-[#03060d] mb-3 leading-snug group-hover:text-[#1c75bc] transition-colors">{t('newsroom.card1.title')}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5 flex-1">{t('newsroom.card1.desc')}</p>
                <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                  <span className="text-xs font-medium text-[#1c75bc]">Read More</span>
                  <svg className="w-4 h-4 text-[#1c75bc] transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7-7 7" /></svg>
                </div>
              </div>
            </article>

            {/* Article 2 */}
            <article className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src="/images/news-scholars.jpg" alt="MansaSend Innovation Challenge" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-[#1c75bc]/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">{t('newsroom.card2.tag')}</div>
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-1">
                <time className="text-xs font-medium text-gray-400 mb-3 block">April 22, 2026</time>
                <h3 className="text-lg md:text-xl font-extrabold text-[#03060d] mb-3 leading-snug group-hover:text-[#1c75bc] transition-colors">{t('newsroom.card2.title')}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5 flex-1">{t('newsroom.card2.desc')}</p>
                <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                  <span className="text-xs font-medium text-[#1c75bc]">Read More</span>
                  <svg className="w-4 h-4 text-[#1c75bc] transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7-7 7" /></svg>
                </div>
              </div>
            </article>

            {/* Article 3 */}
            <article className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full md:col-span-2 xl:col-span-1">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src="/images/news-wallet.jpg" alt="MansaSend Wallet daily interest" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-[#03060d]/80 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">{t('newsroom.card3.tag')}</div>
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-1">
                <time className="text-xs font-medium text-gray-400 mb-3 block">April 1, 2026</time>
                <h3 className="text-lg md:text-xl font-extrabold text-[#03060d] mb-3 leading-snug group-hover:text-[#1c75bc] transition-colors">{t('newsroom.card3.title')}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5 flex-1">{t('newsroom.card3.desc')}</p>
                <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                  <span className="text-xs font-medium text-[#1c75bc]">Read More</span>
                  <svg className="w-4 h-4 text-[#1c75bc] transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7-7 7" /></svg>
                </div>
              </div>
            </article>

          </div>

          {/* ── Load More ── */}
          <div className="flex justify-center mt-12 md:mt-16">
            <button className="ms-btn-outline px-8 py-3 !border-gray-300 !text-gray-600 hover:!bg-[#1c75bc]/5 hover:!border-[#1c75bc] hover:!text-[#1c75bc] transition-all duration-200">
              {t('newsroom.load_more')}
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}