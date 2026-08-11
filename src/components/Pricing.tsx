import { useLang } from '@/contexts/LangContext';
import { useReveal } from '@/hooks/useReveal';
import { Check } from 'lucide-react';

type PlanLang = {
  features: string[];
  btn: string;
  badge?: string;
};

const plans = [
  {
    name: 'Basic',
    price: '70₾',
    featured: false,
    ka: {
      features: ['მობილური აპლიკაცია', 'ბაზისური ანალიტიკა', 'შეტყობინებები', '1,000 მ² დაფარვა', 'სტანდარტული მხარდაჭერა'],
      btn: 'გეგმის არჩევა',
    },
    en: {
      features: ['Mobile Application', 'Basic Analytics', 'Notifications', '1,000 m² Coverage', 'Standard Support'],
      btn: 'Choose Plan',
    },
  },
  {
    name: 'Standard',
    price: '120₾',
    featured: true,
    ka: {
      badge: 'რეკომენდებული',
      features: ['ყველაფერი Basic-იდან', 'AI ავტომატიზაცია', 'ამინდის პროგნოზი', '5,000 მ² დაფარვა', 'პრიორიტეტული მხარდაჭერა'],
      btn: 'ინსტალაციის მოთხოვნა',
    },
    en: {
      badge: 'Recommended',
      features: ['Everything in Basic', 'AI Automation', 'Weather Forecast', '5,000 m² Coverage', 'Priority Support'],
      btn: 'Request Installation',
    },
  },
  {
    name: 'Pro',
    price: '150₾',
    featured: false,
    ka: {
      features: ['ყველაფერი Standard-იდან', 'მოსავლის პროგნოზირება', 'დაავადების AI გამოვლენა', 'შეუზღუდავი დაფარვა', '24/7 მხარდაჭერა'],
      btn: 'გეგმის არჩევა',
    },
    en: {
      features: ['Everything in Standard', 'Yield Prediction', 'AI Disease Detection', 'Unlimited Coverage', '24/7 Support'],
      btn: 'Choose Plan',
    },
  },
];

export default function Pricing() {
  const { lang, t } = useLang();
  const ref = useReveal();

  return (
    <section id="pricing" className="bg-light py-[120px]" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <p className="section-label text-center reveal">{t('ფასები', 'PRICING')}</p>
        <h2 className="font-display text-4xl md:text-[48px] text-dark text-center mt-4 reveal" style={{ transitionDelay: '0.1s' }}>
          {t('გამჭვირვალე ფასები.', 'Transparent Pricing.')}
        </h2>
        <p className="font-body text-lg text-body-muted text-center max-w-[480px] mx-auto mt-4 reveal" style={{ transitionDelay: '0.2s' }}>
          {t(
            'ყოველგვარი დამალული გადასახადის გარეშე. Hardware ფასი განისაზღვრება სათბურის ზომით.',
            'No hidden fees. Hardware price is determined by greenhouse size.'
          )}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {plans.map((plan, i) => {
            const langData: PlanLang = lang === 'ka' ? plan.ka : plan.en;
            return (
              <div
                key={i}
                className="relative rounded-[20px] p-10 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] reveal"
                style={{
                  transitionDelay: `${0.1 * i}s`,
                  background: '#fff',
                  border: plan.featured ? '2px solid #3DB85C' : '2px solid transparent',
                }}
              >
                {plan.featured && langData.badge && (
                  <span className="absolute top-4 right-4 bg-brand text-light text-[11px] font-body font-medium px-3 py-1 rounded-full">
                    {langData.badge}
                  </span>
                )}
                <p className="font-body text-[13px] uppercase tracking-wider text-body-muted">{plan.name}</p>
                <div className="mt-3 mb-6">
                  <span className="font-display text-[56px] font-bold text-dark">{plan.price}</span>
                  <span className="font-body text-base text-body-muted ml-1">/{t('თვეში', 'month')}</span>
                </div>
                <div className="h-px w-full mb-6" style={{ background: '#E5E5E0' }} />
                <ul className="space-y-3 mb-8">
                  {langData.features.map((f: string, j: number) => (
                    <li key={j} className="flex items-start gap-3 font-body text-[15px] text-dark leading-relaxed">
                      <Check size={16} className="text-brand mt-1 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`w-full h-12 flex items-center justify-center rounded-xl font-body text-sm font-medium transition-all duration-300 ${
                    plan.featured
                      ? 'btn-primary'
                      : 'btn-outline-brand'
                  }`}
                >
                  {langData.btn}
                </a>
              </div>
            );
          })}
        </div>

        <p className="font-body text-sm text-body-muted text-center mt-10 reveal" style={{ transitionDelay: '0.3s' }}>
          {t(
            'Hardware ინსტალაციის ფასი ცალკე განისაზღვრება. კონსულტაცია — უფასოა.',
            'Hardware installation is priced separately. Consultation is always free.'
          )}
        </p>
      </div>
    </section>
  );
}
