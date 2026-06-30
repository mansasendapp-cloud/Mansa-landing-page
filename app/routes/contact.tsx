// contact.tsx — MansaSend Contact Us Page
// Sections: Hero → Quick Support Cards → Contact Form & Details

import type { MetaFunction } from "react-router";
import { useTranslation } from "react-i18next";
import Navbar from "~/components/layout/Navbar";
import Footer from "~/components/layout/Footer";
import { useScrollAnimation } from "~/lib/useScrollAnimation";

export const meta: MetaFunction = () => [
  { title: "Contact Us — MansaSend" },
  { name: "description", content: "Get in touch with MansaSend. Reach our support team, read our FAQs, or submit a business inquiry today." },
];

export default function Contact() {
  useScrollAnimation();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── Hero Header ── */}
      <section className="relative py-20 md:py-28 bg-[#f8fafc] border-b border-gray-100 overflow-hidden">
        <div className="absolute inset-0 ms-chevron-pattern-white opacity-20 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#03060d] tracking-tight">
            {t('contact.hero.title')}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            {t('contact.hero.desc')}
          </p>
        </div>
      </section>

      {/* ── Quick Support Cards ── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-on-scroll">
            
            {/* Card: FAQs */}
            <div className="group bg-[#f8fafc] rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 mx-auto bg-[#1c75bc]/10 rounded-full flex items-center justify-center text-[#1c75bc] mb-6 group-hover:bg-[#1c75bc] group-hover:text-white transition-all duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-extrabold text-[#03060d] mb-2">{t('contact.cards.faqs')}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{t('contact.cards.faqs_desc')}</p>
              <a href="#faqs" className="text-[#1c75bc] font-bold text-sm hover:underline inline-flex items-center gap-1">
                {t('contact.cards.faqs')}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </a>
            </div>

            {/* Card: Support */}
            <div className="group bg-[#f8fafc] rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 mx-auto bg-[#1c75bc]/10 rounded-full flex items-center justify-center text-[#1c75bc] mb-6 group-hover:bg-[#1c75bc] group-hover:text-white transition-all duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.94L13.732 2.06c-.77-1.333-2.484-1.333-3.254 0L3.732 19.06c-.77 1.273.192 2.94 1.732 2.94z" />
                </svg>
              </div>
              <h3 className="text-xl font-extrabold text-[#03060d] mb-2">{t('contact.cards.support')}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{t('contact.cards.support_desc')}</p>
              <a href="#form" className="text-[#1c75bc] font-bold text-sm hover:underline inline-flex items-center gap-1">
                {t('contact.cards.support')}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </a>
            </div>

            {/* Card: Sales */}
            <div className="group bg-[#f8fafc] rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 mx-auto bg-[#1c75bc]/10 rounded-full flex items-center justify-center text-[#1c75bc] mb-6 group-hover:bg-[#1c75bc] group-hover:text-white transition-all duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-extrabold text-[#03060d] mb-2">{t('contact.cards.sales')}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{t('contact.cards.sales_desc')}</p>
              <a href="#form" className="text-[#1c75bc] font-bold text-sm hover:underline inline-flex items-center gap-1">
                {t('contact.cards.sales')}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ── Contact Form & Details ── */}
      <section id="form" className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Left: Form */}
            <div className="bg-[#f8fafc] rounded-2xl p-8 shadow-sm animate-on-scroll">
              <h2 className="text-2xl font-extrabold text-[#03060d] mb-2">{t('contact.form.title')}</h2>
              <p className="text-gray-500 text-sm mb-6">{t('contact.form.desc')}</p>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-[#03060d] mb-1">{t('contact.form.name_label')}</label>
                    <input type="text" id="name" placeholder={t('contact.form.name_placeholder')} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#1c75bc]/50 focus:border-transparent transition-all placeholder-gray-400 text-sm" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-[#03060d] mb-1">{t('contact.form.email_label')}</label>
                    <input type="email" id="email" placeholder={t('contact.form.email_placeholder')} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#1c75bc]/50 focus:border-transparent transition-all placeholder-gray-400 text-sm" />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-bold text-[#03060d] mb-1">{t('contact.form.subject_label')}</label>
                  <select id="subject" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#1c75bc]/50 focus:border-transparent transition-all text-sm text-gray-600">
                    <option value="">{t('contact.form.subject_placeholder')}</option>
                    <option value="support">Technical Support</option>
                    <option value="business">Business Integration</option>
                    <option value="feedback">General Feedback</option>
                    <option value="billing">Billing or Account Issue</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-[#03060d] mb-1">{t('contact.form.message_label')}</label>
                  <textarea id="message" rows={4} placeholder={t('contact.form.message_placeholder')} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#1c75bc]/50 focus:border-transparent transition-all placeholder-gray-400 text-sm resize-none"></textarea>
                </div>
                <button type="submit" className="ms-btn-primary w-full text-center justify-center py-3.5">{t('contact.form.submit')}</button>
              </form>
            </div>

            {/* Right: Contact Details */}
            <div className="flex flex-col justify-center space-y-8 animate-on-scroll">
              <div>
                <h2 className="text-2xl font-extrabold text-[#03060d] mb-4">{t('contact.details.title')}</h2>
                <p className="text-gray-500 text-sm">{t('contact.details.desc')}</p>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1c75bc]/10 flex items-center justify-center text-[#1c75bc] flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-[#03060d] text-sm">{t('contact.details.email_label')}</p>
                    <a href="mailto:hello@mansasend.com" className="text-gray-500 text-sm hover:text-[#1c75bc] transition-colors">hello@mansasend.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1c75bc]/10 flex items-center justify-center text-[#1c75bc] flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-[#03060d] text-sm">{t('contact.details.phone_label')}</p>
                    <a href="tel:+224123456789" className="text-gray-500 text-sm hover:text-[#1c75bc] transition-colors">+224 123 456 789</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1c75bc]/10 flex items-center justify-center text-[#1c75bc] flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-[#03060d] text-sm">{t('contact.details.location_label')}</p>
                    <p className="text-gray-500 text-sm">Conakry, Republic of Guinea</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}