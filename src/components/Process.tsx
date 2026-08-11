import { useLang } from '@/contexts/LangContext';
import { useReveal } from '@/hooks/useReveal';
import { Search, Wrench, Smartphone, Shield } from 'lucide-react';

const steps = [
  {
    num: '01',
    icon: Search,
    ka: { title: 'კონსულტაცია და შეფასება', time: '1–2 დღე', body: 'ჩვენი ინჟინერი სათბურს ადგილზე შეაფასებს, განსაზღვრავს სენსორების განთავსებას და მოგამზადებთ ინდივიდუალურ გეგმას.' },
    en: { title: 'Consultation & Assessment', time: '1–2 days', body: 'Our engineer visits your greenhouse, assesses the space, and prepares a custom installation plan.' },
  },
  {
    num: '02',
    icon: Wrench,
    ka: { title: 'Hardware ინსტალაცია', time: '1 დღე', body: 'ვაყენებთ სენსორებს, Raspberry Pi 5 კონტროლერს და ვაკავშირებთ სარწყავ და ვენტილაციის სისტემებს. სუფთად, სწრაფად, პროფესიონალურად.' },
    en: { title: 'Hardware Installation', time: '1 day', body: 'We install sensors, the Raspberry Pi 5 controller and connect to your irrigation and ventilation systems. Clean, fast, professional.' },
  },
  {
    num: '03',
    icon: Smartphone,
    ka: { title: 'Software და გაშვება', time: '2–3 საათი', body: 'ვაყენებთ მობილურ აპს, ვამოქმედებთ AI სისტემას და გაძლევთ სრულ ტრენინგს სანამ სრულად კომფორტულად არ იქნებით.' },
    en: { title: 'Software & Launch', time: '2–3 hours', body: 'We deploy the mobile app, activate the AI system and provide full training until you\'re completely comfortable.' },
  },
  {
    num: '04',
    icon: Shield,
    ka: { title: 'მუდმივი მხარდაჭერა', time: 'მუდმივი', body: 'AI სისტემა სწავლობს თქვენს სათბურს. ჩვენ ვართ ხელმისაწვდომი ნებისმიერ კითხვაზე და ვაგრძელებთ სისტემის გაუმჯობესებას.' },
    en: { title: 'Ongoing Support', time: 'Ongoing', body: 'The AI learns your specific greenhouse. We remain available for any questions and keep improving the system over time.' },
  },
];

export default function Process() {
  const { t } = useLang();
  const ref = useReveal();

  return (
    <section id="process" className="bg-dark py-[140px]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <p className="section-label reveal">{t('პროცესი', 'THE PROCESS')}</p>
        <h2 className="font-display text-4xl md:text-[48px] text-light mt-4 leading-tight reveal" style={{ transitionDelay: '0.1s' }}>
          {t('ოთხი ნაბიჯი.\nსრული ავტომატიზაცია.', 'Four Steps.\nFull Automation.').split('\n').map((l, i) => (
            <span key={i} className="block">{l}</span>
          ))}
        </h2>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative">
          {/* Connector line - desktop */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-px" style={{ background: 'rgba(61,184,92,0.2)' }} />

          {steps.map((step, i) => {
            const Icon = step.icon;
            const data = t(step.ka as any, step.en as any) as any;
            return (
              <div key={i} className="relative reveal-left overflow-visible" style={{ transitionDelay: `${0.15 * i}s` }}>
                <div className="font-display text-[80px] leading-none text-brand/[0.08] select-none pointer-events-none mb-4" aria-hidden="true">
                  {step.num}
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-5" style={{ background: 'rgba(61,184,92,0.1)' }}>
                    <Icon size={24} className="text-brand" />
                  </div>
                  <h3 className="font-body text-xl font-medium text-light mb-2">
                    {t(step.ka.title, step.en.title)}
                  </h3>
                  <span className="inline-block bg-brand/20 text-brand text-xs font-body px-3 py-1 rounded-full mb-4">
                    {t(step.ka.time, step.en.time)}
                  </span>
                  <p className="font-body text-[15px] text-light/65 leading-[1.8]">
                    {t(step.ka.body, step.en.body)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-24 reveal" style={{ transitionDelay: '0.3s' }}>
          <p className="font-body text-lg text-light/60 mb-6">
            {t('მზად ხართ? პირველი ნაბიჯი უფასოა.', 'Ready? The first step is free.')}
          </p>
          <a href="#contact" className="btn-primary h-[52px] px-10 text-base">
            {t('უფასო კონსულტაცია', 'Free Consultation')}
          </a>
        </div>
      </div>
    </section>
  );
}
