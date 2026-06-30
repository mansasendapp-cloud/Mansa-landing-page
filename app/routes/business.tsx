// business.tsx — MansaSend Business Page
// Sections: Hero → Strategic Rail Cards → Final CTA

import type { MetaFunction } from "react-router";
import { useTranslation } from "react-i18next";
import Navbar from "~/components/layout/Navbar";
import Footer from "~/components/layout/Footer";
import { useScrollAnimation } from "~/lib/useScrollAnimation";

export const meta: MetaFunction = () => [
  { title: "Business — MansaSend" },
  { name: "description", content: "Plug your business into MansaSend. Access mobile money rails, bulk payouts, and agent banking across 40+ African countries." },
];

const STRATEGIC_RAILS = [
  { title_key: "mobile", desc_key: "mobile_desc", icon: "M3 6h18M3 12h18M3 18h18" },
  { title_key: "bulk", desc_key: "bulk_desc", icon: "M16 6l-4-4-4 4M12 2v12" },
  { title_key: "agent", desc_key: "agent_desc", icon: "M3 12l9-7 9 7-9 7-9-7z" },
];

export default function Business() {
  useScrollAnimation();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── Hero Section ── */}
      <section className="relative py-24 md:py-28 ms-gradient-hero overflow-hidden">
        <div className="absolute inset-0 ms-chevron-pattern-white pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 
            className="text-4xl md:text-5xl font-extrabold text-white mb-6"
            dangerouslySetInnerHTML={{ __html: t('business.hero.title') }} 
          />
          <p 
            className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed"
            dangerouslySetInnerHTML={{ __html: t('business.hero.desc') }} 
          />
        </div>
      </section>

      {/* ── Strategic Rails Grid ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-on-scroll">
            {STRATEGIC_RAILS.map(({ title_key, desc_key, icon }, i) => (
              <div 
                key={title_key} 
                className="group border border-gray-100 bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:border-[#1c75bc]/30"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-[#1c75bc]/5 text-[#1c75bc] flex items-center justify-center mb-6 group-hover:bg-[#1c75bc] group-hover:text-white transition-all duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                  </svg>
                </div>
                <h3 className="text-lg font-extrabold text-[#03060d] mb-3">{t(`business.rails.${title_key}`)}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{t(`business.rails.${desc_key}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-20 bg-[#03060d] ms-chevron-pattern-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1c75bc]/5 to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 text-center animate-on-scroll">
          <h2 
            className="text-3xl sm:text-5xl font-extrabold text-white mb-5"
            dangerouslySetInnerHTML={{ __html: t('business.cta.title') }} 
          />
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">{t('business.cta.desc')}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#contact" className="ms-btn-primary text-base px-10 py-4">{t('business.cta.btn')}</a>
            <a href="/about" className="ms-btn-outline text-base px-10 py-4 !border-white/30 !text-white hover:!bg-white/10">{t('business.cta.btn2')}</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}