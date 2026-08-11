import { useLang } from '@/contexts/LangContext';
import { useReveal } from '@/hooks/useReveal';

const features = [
  {
    img: '/AI.jpg',
    ka: { label: 'AI მართვა', desc: 'სისტემა იღებს გადაწყვეტილებებს მონაცემების საფუძველზე' },
    en: { label: 'AI Control', desc: 'The system makes decisions based on live sensor data' },
    alt: 'Aerial view of modern greenhouse rows',
  },
  {
    img: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1200',
    ka: { label: 'მობილური მონიტორინგი', desc: 'სათბური ჯიბეში — ნებისმიერი ადგილიდან' },
    en: { label: 'Mobile Monitoring', desc: 'Your greenhouse in your pocket — from anywhere' },
    alt: 'Farmer using smartphone outdoors',
  },
  {
    img: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1200',
    ka: { label: 'ავტო-მორწყვა', desc: 'წყალი, სასუქი და ვენტილაცია — ავტომატურად' },
    en: { label: 'Auto-Irrigation', desc: 'Water, nutrients and ventilation — automated' },
    alt: 'Green leaves with water droplets',
  },
  {
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
    ka: { label: 'სენსორის ქსელი', desc: '6 სენსორი. რეალური დრო. ნულოვანი გამოტოვება.' },
    en: { label: 'Sensor Network', desc: '6 sensors. Real time. Zero missed events.' },
    alt: 'Circuit board technology close-up',
  },
];

export default function Services() {
  const { t } = useLang();
  const ref = useReveal();

  return (
    <section id="service" className="bg-light py-[120px]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <p className="section-label text-center reveal">{t('ჩვენი სერვისი', 'OUR SERVICE')}</p>
        <h2 className="font-display text-4xl md:text-[48px] text-dark text-center mt-4 leading-tight reveal" style={{ transitionDelay: '0.1s' }}>
          {t('ჭკვიანი სათბური.\nმარტივი მართვა.', 'Smart Greenhouse.\nSimple Control.').split('\n').map((l, i) => (
            <span key={i} className="block">{l}</span>
          ))}
        </h2>
        <p className="font-body text-lg text-body-muted text-center max-w-[520px] mx-auto mt-6 reveal" style={{ transitionDelay: '0.2s' }}>
          {t(
            'ჩვენ ვაყენებთ სრულ სისტემას — ინსტალაციიდან AI-ის გაშვებამდე. თქვენ მხოლოდ შედეგს ხედავთ.',
            'We install the complete system — from hardware to AI launch. You only see the results.'
          )}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px] mt-16">
          {features.map((f, i) => (
            <div
              key={i}
              className="relative h-[400px] overflow-hidden group cursor-pointer reveal-scale"
              style={{ transitionDelay: `${0.1 * i}s` }}
            >
              <img
                src={f.img}
                alt={f.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 group-hover:from-black/85 transition-all duration-300" />
              <div className="absolute bottom-0 left-0 p-8">
                <p className="section-label mb-2">{t(f.ka.label, f.en.label)}</p>
                <p className="font-body text-base text-light/80 max-w-[320px]">
                  {t(f.ka.desc, f.en.desc)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}