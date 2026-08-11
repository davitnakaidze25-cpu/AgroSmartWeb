import { useLang } from '@/contexts/LangContext';

const navLinks = [
  { ka: 'სერვისი', en: 'Service', href: '#service' },
  { ka: 'პროცესი', en: 'Process', href: '#process' },
  { ka: 'ფასები', en: 'Pricing', href: '#pricing' },
  { ka: 'კონტაქტი', en: 'Contact', href: '#contact' },
];

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-footer">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Left */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
                <path d="M14 2C14 2 6 8 6 16c0 5.5 3.6 10 8 10s8-4.5 8-10c0-8-8-14-8-14z" fill="#3DB85C" opacity="0.9"/>
                <path d="M14 10v14M10 18c2-2 6-2 8 0" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span className="font-display text-lg text-light">AgroSmart</span>
            </div>
            <p className="font-body text-sm text-light/40">Growing Smarter — AgroSmart © 2025</p>
          </div>

          {/* Center */}
          <div className="flex gap-6 justify-center flex-wrap">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="font-body text-[13px] text-light/50 hover:text-light/80 transition-colors">
                {t(link.ka, link.en)}
              </a>
            ))}
          </div>

          {/* Right */}
          <div className="text-right">
            <p className="font-body text-[13px] text-light/40">Built in Georgia 🇬🇪</p>
            <div className="flex gap-4 justify-end mt-3">
              {['Facebook', 'Instagram', 'LinkedIn'].map((s) => (
                <a key={s} href="#" className="font-body text-xs text-light/40 hover:text-light/70 transition-colors">{s}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <p className="font-body text-[13px] text-light/30 text-center py-5">
          © 2025 AgroSmart. {t('ყველა უფლება დაცულია.', 'All rights reserved.')}
        </p>
      </div>
    </footer>
  );
}
