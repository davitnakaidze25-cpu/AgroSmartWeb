import { useLang } from '@/contexts/LangContext';
import { useReveal } from '@/hooks/useReveal';

export default function Testimonial() {
  const { t } = useLang();
  const ref = useReveal();

  return (
    <section className="bg-mid py-[100px]" ref={ref}>
      <div className="max-w-[720px] mx-auto px-6 text-center relative">
        <span className="font-display text-[120px] leading-none text-brand/[0.15] absolute -top-8 left-4 select-none pointer-events-none">"</span>
        <blockquote className="font-display italic text-2xl md:text-[28px] text-light leading-[1.6] relative z-10 reveal">
          {t(
            'პირველ კვირაში ვიგრძენი განსხვავება. სისტემამ ყველაფერი გააკეთა — მე მხოლოდ შედეგი ვნახე.',
            'I felt the difference in the first week. The system did everything — I just saw the results.'
          )}
        </blockquote>
        <div className="flex items-center justify-center gap-4 mt-8 reveal" style={{ transitionDelay: '0.15s' }}>
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120"
            alt="Giorgi M."
            className="w-[60px] h-[60px] rounded-full object-cover border-2 border-brand"
            loading="lazy"
          />
          <p className="font-body text-sm text-brand">
            {t('— გიორგი ბ., სათბურის მფლობელი, კახეთი', '— Giorgi B., Greenhouse Owner, Kakheti')}
          </p>
        </div>
      </div>
    </section>
  );
}
