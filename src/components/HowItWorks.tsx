import { useLang } from '@/contexts/LangContext';
import { useReveal } from '@/hooks/useReveal';

const nodes = [
  {
    ka: { title: 'სენსორები', sub: 'ტემპერატურა, ტენი, CO₂, pH, სინათლე, ნიადაგი' },
    en: { title: 'Sensors', sub: 'Temperature, humidity, CO₂, pH, light, soil' },
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#3DB85C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="14" y="4" width="8" height="22" rx="4" />
        <line x1="18" y1="26" x2="18" y2="32" />
        <line x1="14" y1="12" x2="10" y2="12" />
        <line x1="14" y1="16" x2="10" y2="16" />
        <line x1="14" y1="20" x2="10" y2="20" />
        <circle cx="18" cy="32" r="2" />
      </svg>
    ),
  },
  {
    ka: { title: 'Raspberry Pi 5', sub: 'ადგილობრივი AI დამუშავება' },
    en: { title: 'Raspberry Pi 5', sub: 'Local AI processing' },
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#3DB85C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="8" width="20" height="20" rx="3" />
        <rect x="13" y="13" width="10" height="10" rx="1" />
        <line x1="13" y1="5" x2="13" y2="8" /><line x1="18" y1="5" x2="18" y2="8" /><line x1="23" y1="5" x2="23" y2="8" />
        <line x1="13" y1="28" x2="13" y2="31" /><line x1="18" y1="28" x2="18" y2="31" /><line x1="23" y1="28" x2="23" y2="31" />
        <line x1="5" y1="13" x2="8" y2="13" /><line x1="5" y1="18" x2="8" y2="18" /><line x1="5" y1="23" x2="8" y2="23" />
        <line x1="28" y1="13" x2="31" y2="13" /><line x1="28" y1="18" x2="31" y2="18" /><line x1="28" y1="23" x2="31" y2="23" />
      </svg>
    ),
  },
  {
    ka: { title: 'ღრუბელი', sub: 'მონაცემების შენახვა და სინქრონიზაცია' },
    en: { title: 'Cloud', sub: 'Data storage and sync' },
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#3DB85C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 24a6 6 0 0 1-.84-11.95A9 9 0 0 1 27 14h1a5 5 0 0 1 1 9.9" />
        <line x1="18" y1="20" x2="18" y2="30" />
        <polyline points="14 26 18 22 22 26" />
      </svg>
    ),
  },
  {
    ka: { title: 'მობილური აპი', sub: 'რეალურ დროში მონიტორინგი' },
    en: { title: 'Mobile App', sub: 'Real-time monitoring' },
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#3DB85C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="10" y="4" width="16" height="28" rx="3" />
        <line x1="16" y1="8" x2="20" y2="8" />
        <circle cx="18" cy="28" r="1" />
      </svg>
    ),
  },
  {
    ka: { title: 'ავტო-კონტროლი', sub: 'მორწყვა, ვენტილაცია, განათება' },
    en: { title: 'Auto-Control', sub: 'Irrigation, ventilation, lighting' },
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#3DB85C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="8" y1="28" x2="8" y2="12" /><circle cx="8" cy="10" r="3" />
        <line x1="18" y1="28" x2="18" y2="8" /><circle cx="18" cy="22" r="3" />
        <line x1="28" y1="28" x2="28" y2="14" /><circle cx="28" cy="12" r="3" />
      </svg>
    ),
  },
];


export default function HowItWorks() {
  const { t } = useLang();
  const ref = useReveal();

  return (
    <section id="how-it-works" className="py-[140px]" style={{ background: 'var(--agro-bg-dark)' }} ref={ref}>
      <div className="max-w-[1100px] mx-auto px-6">
        {/* Header */}
        <p className="section-label text-center reveal">{t('როგორ მუშაობს', 'HOW IT WORKS')}</p>
        <h2 className="font-display text-4xl md:text-[52px] text-light text-center mt-4 leading-[1.15] reveal" style={{ transitionDelay: '0.1s' }}>
          {t('სენსორიდან სმარტფონამდე.', 'From Sensor to Smartphone.')}
        </h2>
        <p className="font-body text-[17px] text-center mt-6 max-w-[500px] mx-auto reveal" style={{ color: 'rgba(255,255,255,0.55)', transitionDelay: '0.2s' }}>
          {t('ხუთი კომპონენტი. ერთი უწყვეტი სისტემა.', 'Five components. One seamless system.')}
        </p>

        {/* Flow Diagram */}
        <div className="mt-20 reveal" style={{ transitionDelay: '0.3s' }}>
          {/* Desktop horizontal */}
          <div className="hidden md:block relative">
            {/* Animated dashed connector line */}
            <svg className="absolute top-[40px] left-[10%] right-[10%] w-[80%] h-[4px] z-0" style={{ overflow: 'visible' }}>
              <line x1="0" y1="2" x2="100%" y2="2" stroke="rgba(61,184,92,0.4)" strokeWidth="2" strokeDasharray="8 6" className="animate-flow-line" />
            </svg>

            <div className="relative z-10 flex justify-between items-start">
              {nodes.map((node, i) => (
                <div key={i} className="flex flex-col items-center text-center" style={{ animation: `node-pulse 2s ease-in-out infinite ${i * 0.4}s` }}>
                  <div className="w-[80px] h-[80px] rounded-full flex items-center justify-center" style={{ background: 'rgba(61,184,92,0.1)', border: '1px solid rgba(61,184,92,0.25)' }}>
                    {node.icon}
                  </div>
                  <p className="font-body text-[15px] font-semibold text-light mt-4">{t(node.ka.title, node.en.title)}</p>
                  <p className="font-body text-[13px] mt-1.5 max-w-[120px] leading-[1.5]" style={{ color: 'rgba(255,255,255,0.45)' }}>
                    {t(node.ka.sub, node.en.sub)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile vertical */}
          <div className="md:hidden relative pl-12">
            {/* Vertical dashed line */}
            <svg className="absolute left-[26px] top-0 bottom-0 w-[4px] h-full z-0" style={{ overflow: 'visible' }}>
              <line x1="2" y1="0" x2="2" y2="100%" stroke="rgba(61,184,92,0.4)" strokeWidth="2" strokeDasharray="8 6" className="animate-flow-line-v" />
            </svg>

            <div className="relative z-10 flex flex-col gap-12">
              {nodes.map((node, i) => (
                <div key={i} className="flex items-start gap-5" style={{ animation: `node-pulse 2s ease-in-out infinite ${i * 0.4}s` }}>
                  <div className="w-[56px] h-[56px] rounded-full flex items-center justify-center shrink-0 -ml-[40px]" style={{ background: 'rgba(61,184,92,0.1)', border: '1px solid rgba(61,184,92,0.25)' }}>
                    <div className="scale-[0.7]">{node.icon}</div>
                  </div>
                  <div>
                    <p className="font-body text-[15px] font-semibold text-light">{t(node.ka.title, node.en.title)}</p>
                    <p className="font-body text-[13px] mt-1 leading-[1.5]" style={{ color: 'rgba(255,255,255,0.45)' }}>
                      {t(node.ka.sub, node.en.sub)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20 reveal" style={{ transitionDelay: '0.3s' }}>
          <a href="#contact" className="btn-primary h-[52px] px-10 text-base">
            {t('ინსტალაციის მოთხოვნა', 'Request Installation')}
          </a>
        </div>
      </div>
    </section>
  );
}
