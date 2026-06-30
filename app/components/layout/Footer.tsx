// Footer.tsx
import { Link } from "react-router";
import { useTranslation } from "react-i18next"; // <--- ADD THIS
import LanguageSwitcher from "../LanguageSwitcher"; // <--- ADD THIS

const FOOTER_LINKS = {
  Personal: [
    { label: "Transfers", href: "/personal#transfers" },
    { label: "Bill Payments", href: "/personal#bills" },
    { label: "QR Payments", href: "/personal#qr" },
    { label: "Savings", href: "/personal#savings" },
  ],
  Business: [
    { label: "Accept Payments", href: "/business#payments" },
    { label: "Business Account", href: "/business#account" },
    { label: "Solutions", href: "/business#solutions" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Newsroom", href: "/newsroom" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};

function MansaSendLogoWhite() {
  return (
    <svg width="140" height="32" viewBox="0 0 140 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="MansaSend">
      <g>
        <path d="M2 28 L2 8 Q2 4 5 4 L9 4 L16 18 L23 4 L27 4 Q30 4 30 8 L30 28" stroke="#1c75bc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M8 16 L16 24 L24 16" stroke="#1c75bc" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M10 20 L16 26 L22 20" stroke="#1c75bc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.6"/>
      </g>
      <text x="38" y="23" fontFamily="Plus Jakarta Sans, Inter, sans-serif" fontWeight="800" fontSize="17" fill="#1c75bc">Mansa</text>
      <text x="88" y="23" fontFamily="Plus Jakarta Sans, Inter, sans-serif" fontWeight="500" fontSize="17" fill="#ffffff">Send</text>
    </svg>
  );
}

export default function Footer() {
  const { t } = useTranslation(); // <--- ADD THIS

  return (
    <footer className="relative bg-[#03060d] text-white overflow-hidden">
      <div className="absolute inset-0 ms-chevron-pattern-white pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── App Download Banner ── */}
        <div className="py-12 border-b border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-extrabold text-white mb-1">
                Get the MansaSend App
              </h3>
              <p className="text-gray-400 text-sm">
                Scan. Pay. Done. — Available on Android & iOS
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a href="#download" className="flex items-center gap-2 bg-white/8 hover:bg-white/15 border border-white/15 rounded-xl px-4 py-2.5 transition-all duration-200" aria-label="Download on Google Play">
                <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="none">
                  <path d="M3.18 23.76c.33.19.71.24 1.08.13l11.37-6.57-2.48-2.48-9.97 8.92z" fill="#EA4335"/>
                  <path d="M20.5 10.56l-2.92-1.68L14.78 12l2.8 2.8 2.92-1.68c.83-.48.83-1.27 0-1.76z" fill="#FBBC04"/>
                  <path d="M3.18.24C2.85.58 2.66 1.1 2.66 1.8v20.4c0 .69.19 1.21.52 1.56l.08.07L14.4 12.13v-.24L3.26.17l-.08.07z" fill="#4285F4"/>
                  <path d="M14.78 12l2.8-2.8-11.4-6.57c-.37-.21-.75-.24-1.08-.07L14.78 12z" fill="#34A853"/>
                </svg>
                <div>
                  <div className="text-[10px] text-gray-400 leading-none">Get it on</div>
                  <div className="text-xs font-bold text-white">Google Play</div>
                </div>
              </a>

              <a href="#download" className="flex items-center gap-2 bg-black hover:bg-gray-900 text-white rounded-xl px-4 py-2.5 transition-all duration-200 border border-black" aria-label="Download on App Store">
                <svg className="w-6 h-6 flex-shrink-0 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div>
                  <div className="text-[10px] text-gray-400 leading-none">Download on the</div>
                  <div className="text-xs font-bold text-white">App Store</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* ── Main Footer Grid ── */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <MansaSendLogoWhite />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Simple payments for everyone in Guinea and across Africa.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[
                { label: "Twitter/X", icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                { label: "Facebook", icon: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
                { label: "Instagram", icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
              ].map(({ label, icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-8 h-8 rounded-full bg-white/8 hover:bg-[#1c75bc] flex items-center justify-center transition-all duration-200"
                >
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d={icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      to={href}
                      className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom Bar ── */}
        <div className="py-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-6">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} MansaSend. {t('footer.rights')}
            </p>
            {/* ADD THE LANGUAGE SWITCHER HERE */}
            <LanguageSwitcher />
          </div>
          <p className="text-xs text-gray-600">
            Serving Guinea & Africa with secure digital payments.
          </p>
        </div>
      </div>
    </footer>
  );
}