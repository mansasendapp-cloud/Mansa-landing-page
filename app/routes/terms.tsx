// terms.tsx — MansaSend Terms & Conditions Page
// Sections: Header → Welcome → Terms Sections

import type { MetaFunction } from "react-router";
import { useTranslation } from "react-i18next";
import Navbar from "~/components/layout/Navbar";
import Footer from "~/components/layout/Footer";
import { useScrollAnimation } from "~/lib/useScrollAnimation";

export const meta: MetaFunction = () => [
  { title: "Terms & Conditions — MansaSend" },
  { name: "description", content: "Read MansaSend's Terms & Conditions." },
];

export default function Terms() {
  useScrollAnimation();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── Header ── */}
      <section className="relative py-20 md:py-28 bg-[#f8fafc] border-b border-gray-100">
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#03060d] mb-2 tracking-tight">
            {t('terms.header.title')}
          </h1>
          <p className="text-gray-500 text-sm sm:text-base mt-2">{t('terms.header.version')}</p>
        </div>
      </section>

      {/* ── Content Body ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-gray-600 leading-relaxed text-base sm:text-lg animate-on-scroll">
          
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#03060d] mb-4">{t('terms.welcome.title')}</h2>
            <p>{t('terms.welcome.desc')}</p>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#03060d] mb-3">{t('terms.section1.title')}</h2>
            <p className="mb-4">{t('terms.section1.desc1')}</p>
            <p>{t('terms.section1.desc2')}</p>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#03060d] mb-3">{t('terms.section2.title')}</h2>
            <p>{t('terms.section2.desc')}</p>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#03060d] mb-3">{t('terms.section3.title')}</h2>
            <ul className="list-disc pl-5 mt-4 space-y-2">
              <li>{t('terms.section3.item1')}</li>
              <li>{t('terms.section3.item2')}</li>
              <li>{t('terms.section3.item3')}</li>
              <li>{t('terms.section3.item4')}</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#03060d] mb-3">{t('terms.section4.title')}</h2>
            <p>{t('terms.section4.desc1')}</p>
            <p className="mt-4">{t('terms.section4.desc2')}</p>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#03060d] mb-3">{t('terms.section5.title')}</h2>
            <p>{t('terms.section5.desc')}</p>
            <ul className="list-disc pl-5 mt-4 space-y-2">
              <li>{t('terms.section5.item1')}</li>
              <li>{t('terms.section5.item2')}</li>
              <li>{t('terms.section5.item3')}</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#03060d] mb-3">{t('terms.section6.title')}</h2>
            <p>{t('terms.section6.desc')}</p>
          </div>
          <div className="pt-6 border-t border-gray-100 text-sm text-gray-400">
            <p>{t('terms.endnote')}</p>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}