import { useState, useEffect } from 'react';
import { useLang } from '@/contexts/LangContext';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { ka: 'სერვისი', en: 'Service', href: '#service' },
  { ka: 'პროცესი', en: 'Process', href: '#process' },
  { ka: 'ფასები', en: 'Pricing', href: '#pricing' },
  { ka: 'კონტაქტი', en: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { lang, toggle, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          height: 72,
          background: scrolled ? 'rgba(10,26,15,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          animation: 'fade-in-nav 0.4s ease-out 0.1s both',
        }}
      >
        <div className="max-w-[1400px] mx-auto h-full flex items-center justify-between px-6 lg:px-12">
          {/* Logo */}
          <a href="#" className="flex items-center gap-0.5">
            <img src="/favicon.ico" alt="AgroSmart Logo" width={56} height={56} style={{ objectFit: 'contain' }} />
            <span className="font-display text-[22px] text-light">AgroSmart</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative font-body text-sm text-light/80 hover:text-light transition-colors group"
              >
                {t(link.ka, link.en)}
                <span className="absolute bottom-[-4px] left-0 w-full h-[2px] bg-brand scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </a>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            {/* Lang toggle */}
            <button
              onClick={toggle}
              className="hidden md:flex items-center rounded-full overflow-hidden text-xs font-body font-medium"
              style={{ background: 'rgba(255,255,255,0.1)' }}
            >
              <span className={`px-3 py-1.5 transition-all ${lang === 'ka' ? 'bg-brand text-light' : 'text-light/60'}`}>
                KA
              </span>
              <span className={`px-3 py-1.5 transition-all ${lang === 'en' ? 'bg-brand text-light' : 'text-light/60'}`}>
                EN
              </span>
            </button>

            {/* CTA */}
            <a href="#contact" className="hidden md:inline-flex btn-primary text-sm h-10 px-5">
              {t('დაგვიკავშირდით', 'Contact Us')}
            </a>

            {/* Mobile toggle */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-light">
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-dark flex flex-col items-center justify-center gap-8"
          style={{ background: 'rgba(10,26,15,0.98)' }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-display text-3xl text-light hover:text-brand transition-colors"
            >
              {t(link.ka, link.en)}
            </a>
          ))}
          <button onClick={() => { toggle(); }} className="font-body text-brand text-lg mt-4">
            {lang === 'ka' ? 'Switch to English' : 'ქართულზე გადასვლა'}
          </button>
          <a href="#contact" onClick={() => setMobileOpen(false)} className="btn-primary text-base h-12 px-8 mt-4">
            {t('დაგვიკავშირდით', 'Contact Us')}
          </a>
        </div>
      )}
    </>
  );
}
