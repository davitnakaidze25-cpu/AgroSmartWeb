import { useLang } from '@/contexts/LangContext';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="relative h-screen w-full overflow-hidden grain-overlay">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(./hero.jpg)' }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to right, rgba(10,26,15,0.97) 45%, rgba(10,26,15,0.3) 100%)' }}
      />

      <div className="relative z-10 h-full max-w-[1400px] mx-auto flex items-center px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center lg:items-center w-full gap-12 lg:gap-0">
          {/* Left */}
          <div className="flex-1 max-w-[560px]" style={{ paddingLeft: '2vw' }}>
            <p
              className="section-label mb-6"
              style={{ animation: 'word-slide-up 0.6s ease-out 0.2s both' }}
            >
              AGROSMART — TBILISI, GEORGIA
            </p>
            <h1 className="font-display text-5xl md:text-[68px] leading-[1.1] text-light font-bold">
              {['სათბური,', 'რომელიც', 'თავად ზრუნავს.'].map((word, i) => {
                const enWords = ['The Greenhouse', 'That Tends', 'Itself.'];
                return (
                  <span
                    key={i}
                    className="block"
                    style={{ animation: `word-slide-up 0.6s ease-out ${i * 80}ms both` }}
                  >
                    {t(word, enWords[i])}
                  </span>
                );
              })}
            </h1>
            <p
              className="font-body text-lg font-light leading-[1.7] text-light/65 max-w-[420px] mt-6"
              style={{ animation: 'word-slide-up 0.6s ease-out 0.5s both' }}
            >
              {t(
                'AI სენსორები. ავტომატური მართვა. მობაილ კონტროლი სადაც არ უნდა იყოთ.',
                'AI sensors. Automated control. Mobile monitoring from anywhere on earth.'
              )}
            </p>
            <div
              className="flex flex-wrap items-center gap-4 mt-10"
              style={{ animation: 'word-slide-up 0.6s ease-out 0.7s both' }}
            >
              <a href="#contact" className="btn-primary h-[52px] px-8 text-base">
                {t('ინსტალაციის მოთხოვნა', 'Request Installation')}
              </a>
              <a href="#service" className="font-body text-light hover:underline transition-all text-base">
                {t('სერვისის ნახვა ↓', 'See Service ↓')}
              </a>
            </div>
          </div>

          {/* Phone mockup */}
          <div
            className="flex-shrink-0 hidden lg:block ml-auto"
            style={{ animation: 'float-up 0.8s ease-out 0.4s both' }}
          >
            <div
              className="relative"
              style={{ transform: 'rotate(3deg) perspective(1200px) rotateY(-5deg)' }}
            >
              {/* Phone frame */}
              <div
                className="w-[290px] rounded-[52px] overflow-hidden relative"
                style={{
                  background: 'linear-gradient(145deg, #2a2a2a 0%, #1a1a1a 50%, #111 100%)',
                  padding: '14px',
                  boxShadow: '0 50px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08) inset, -8px 0 20px rgba(0,0,0,0.3)',
                }}
              >
                {/* Side buttons */}
                <div className="absolute -left-[2px] top-[100px] w-[3px] h-[30px] rounded-l-sm" style={{ background: '#333' }} />
                <div className="absolute -left-[2px] top-[150px] w-[3px] h-[50px] rounded-l-sm" style={{ background: '#333' }} />
                <div className="absolute -left-[2px] top-[210px] w-[3px] h-[50px] rounded-l-sm" style={{ background: '#333' }} />
                <div className="absolute -right-[2px] top-[160px] w-[3px] h-[70px] rounded-r-sm" style={{ background: '#333' }} />

                {/* Screen */}
                <div className="rounded-[40px] overflow-hidden relative" style={{ background: '#fff' }}>
                  {/* Status bar */}
                  <div className="relative flex items-center justify-between px-6 pt-3 pb-1" style={{ background: '#3DB85C' }}>
                    <span className="font-body text-[11px] text-light/90 font-medium">9:41</span>
                    {/* Dynamic Island */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[90px] h-[26px] rounded-full" style={{ background: '#1a1a1a' }} />
                    <div className="flex items-center gap-1">
                      <svg width="14" height="10" viewBox="0 0 14 10" fill="white" opacity="0.9"><rect x="0" y="6" width="3" height="4" rx="0.5"/><rect x="4" y="4" width="3" height="6" rx="0.5"/><rect x="8" y="1" width="3" height="9" rx="0.5"/></svg>
                      <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="white" strokeWidth="1" opacity="0.9"><rect x="0.5" y="0.5" width="14" height="9" rx="2"/><rect x="2" y="2" width="8" height="6" rx="1" fill="white"/><rect x="15" y="3" width="1" height="4" rx="0.5" fill="white"/></svg>
                    </div>
                  </div>

                  {/* App header */}
                  <div className="px-5 pt-3 pb-4 text-center" style={{ background: '#3DB85C' }}>
                    <p className="text-light text-[15px] font-body font-medium">
                      {t('სათბურის მონიტორინგი', 'Greenhouse Monitor')}
                    </p>
                    <p className="text-light/70 text-[11px] font-body mt-0.5">
                      {t('სათბური #1 — კახეთი', 'Greenhouse #1 — Kakheti')}
                    </p>
                  </div>

                  {/* Sensor grid */}
                  <div className="grid grid-cols-2 gap-2.5 p-4">
                    {[
                      { icon: '💧', val: '65%', label: t('ტენიანობა', 'Humidity'), color: '#EBF5FF' },
                      { icon: '🌡️', val: '24°C', label: t('ტემპერატურა', 'Temp'), color: '#FFF5EB' },
                      { icon: '💨', val: '420', label: 'CO₂ ppm', color: '#F0F0FF' },
                      { icon: '☀️', val: '850', label: 'lux', color: '#FFFBEB' },
                      { icon: '🧪', val: '6.5', label: 'pH', color: '#EBFFF0' },
                      { icon: '🌱', val: '72%', label: t('ნიადაგი', 'Soil'), color: '#F0FFEB' },
                    ].map((s, i) => (
                      <div
                        key={i}
                        className="rounded-2xl p-3 text-center transition-transform"
                        style={{ background: s.color }}
                      >
                        <div className="text-lg mb-0.5">{s.icon}</div>
                        <div className="text-dark font-body font-semibold text-[17px] leading-tight">{s.val}</div>
                        <div className="font-body text-[10px] mt-0.5" style={{ color: '#888' }}>{s.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Status bar */}
                  <div className="mx-4 mb-3 px-4 py-2.5 rounded-xl flex items-center gap-2 text-[11px] font-body font-medium" style={{ background: '#EBFFF0', color: '#2A9147' }}>
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: '#3DB85C', boxShadow: '0 0 6px rgba(61,184,92,0.5)' }} />
                    {t('ყველა სისტემა ნორმალურად', 'All systems normal')}
                  </div>

                  {/* Bottom nav */}
                  <div className="flex justify-around py-3 mx-3 mb-2 rounded-2xl" style={{ background: '#F8F8F8' }}>
                    {[
                      { icon: '🏠', active: true },
                      { icon: '📊', active: false },
                      { icon: '⚙️', active: false },
                      { icon: '👤', active: false },
                    ].map((ic, i) => (
                      <div key={i} className="flex flex-col items-center gap-0.5">
                        <span className={`text-base ${ic.active ? 'opacity-100' : 'opacity-30'}`}>{ic.icon}</span>
                        {ic.active && <span className="w-1 h-1 rounded-full" style={{ background: '#3DB85C' }} />}
                      </div>
                    ))}
                  </div>

                  {/* Home indicator */}
                  <div className="flex justify-center pb-2">
                    <div className="w-[100px] h-[4px] rounded-full" style={{ background: '#ddd' }} />
                  </div>
                </div>
              </div>

              {/* Reflection/glow */}
              <div
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[200px] h-[30px] rounded-full blur-2xl"
                style={{ background: 'rgba(61,184,92,0.15)' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-light/40" style={{ animation: 'bounce-down 2s infinite' }}>
        <ChevronDown size={24} />
      </div>
    </section>
  );
}
