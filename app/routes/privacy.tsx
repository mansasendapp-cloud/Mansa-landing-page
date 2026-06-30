// privacy.tsx — MansaSend Privacy Policy Page
// Sections: Header → Data Collection & Legal Sections

import type { MetaFunction } from "react-router";
import { useTranslation } from "react-i18next";
import Navbar from "~/components/layout/Navbar";
import Footer from "~/components/layout/Footer";
import { useScrollAnimation } from "~/lib/useScrollAnimation";

export const meta: MetaFunction = () => [
  { title: "Privacy Policy — MansaSend" },
  { name: "description", content: "Read MansaSend's Privacy Policy." },
];

export default function Privacy() {
  useScrollAnimation();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── Header ── */}
      <section className="relative py-20 md:py-28 bg-[#f8fafc] border-b border-gray-100">
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#03060d] mb-2 tracking-tight">
            {t('privacy.header.title')}
          </h1>
          <p className="text-gray-500 text-sm sm:text-base mt-2">{t('privacy.header.version')}</p>
        </div>
      </section>

      {/* ── Content Body ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-gray-600 leading-relaxed text-base sm:text-lg animate-on-scroll">
          <div><p>{t('privacy.intro')}</p></div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#03060d] mb-3">{t('privacy.section1.title')}</h2>
            <p>{t('privacy.section1.desc')}</p>
            <ul className="list-disc pl-5 mt-4 space-y-2">
              <li>{t('privacy.section1.item1')}</li>
              <li>{t('privacy.section1.item2')}</li>
              <li>{t('privacy.section1.item3')}</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#03060d] mb-3">{t('privacy.section2.title')}</h2>
            <p>{t('privacy.section2.desc')}</p>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#03060d] mb-3">{t('privacy.section3.title')}</h2>
            <p>{t('privacy.section3.desc')}</p>
            <ol className="list-decimal pl-5 mt-4 space-y-4">
              <li><span className="font-bold text-[#03060d]">{t('privacy.section3.item1_title')}</span> {t('privacy.section3.item1_desc')}</li>
              <li><span className="font-bold text-[#03060d]">{t('privacy.section3.item2_title')}</span> {t('privacy.section3.item2_desc')}</li>
              <li><span className="font-bold text-[#03060d]">{t('privacy.section3.item3_title')}</span> {t('privacy.section3.item3_desc')}</li>
            </ol>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#03060d] mb-3">{t('privacy.section4.title')}</h2>
            <p>{t('privacy.section4.desc')}</p>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#03060d] mb-3">{t('privacy.section5.title')}</h2>
            <p dangerouslySetInnerHTML={{ __html: t('privacy.section5.desc') }} />
          </div>
          <div className="pt-6 border-t border-gray-100 text-sm text-gray-400">
            <p>{t('privacy.endnote')}</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}