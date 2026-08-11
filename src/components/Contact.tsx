import { useLang } from '@/contexts/LangContext';
import { useReveal } from '@/hooks/useReveal';
import { useState } from 'react';
import { MessageCircle, CheckCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const { t } = useLang();
  const ref = useReveal();
  const [form, setForm] = useState({ name: '', phone: '', email: '', size: '', plan: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    try {
      const resp = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/submit-contact`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            name: form.name,
            phone: form.phone,
            email: form.email || null,
            greenhouse_size: form.size || null,
            plan: form.plan || null,
            message: form.message || null,
          }),
        }
      );

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(err.error || 'Submission failed');
      }

      setSubmitted(true);
      setForm({ name: '', phone: '', email: '', size: '', plan: '', message: '' });
      toast.success(t('მოთხოვნა წარმატებით გაიგზავნა!', 'Request sent successfully!'));
    } catch (err) {
      console.error('Submit error:', err);
      toast.error(t('შეცდომა მოხდა. გთხოვთ სცადოთ მოგვიანებით.', 'An error occurred. Please try again later.'));
    } finally {
      setSubmitting(false);
    }
  };

  const sizes = ['100–500 მ²', '500–1,000 მ²', '1,000–5,000 მ²', '5,000+ მ²'];
  const planOptions = ['Basic', 'Standard', 'Pro', t('არ ვიცი', "I don't know")];

  return (
    <section id="contact" className="bg-dark" ref={ref}>
      <div className="py-[140px] max-w-[1400px] mx-auto px-6 lg:px-12">
        <p className="section-label reveal">{t('კონტაქტი', 'CONTACT')}</p>
        <h2 className="font-display text-4xl md:text-[52px] text-light mt-4 reveal" style={{ transitionDelay: '0.1s' }}>
          {t('დაიწყეთ დღესვე.', 'Start Today.')}
        </h2>
        <p className="font-body text-lg text-light/60 mt-4 reveal" style={{ transitionDelay: '0.2s' }}>
          {t('შეავსეთ ფორმა — 24 საათში დაგიკავშირდებით.', "Fill the form — we'll reach out within 24 hours.")}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mt-16">
          {/* Form */}
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-16 reveal">
              <div className="w-16 h-16 rounded-full bg-brand/20 flex items-center justify-center mb-4">
                <CheckCircle size={32} className="text-brand" />
              </div>
              <h3 className="font-display text-2xl text-light mb-2">
                {t('მადლობა!', 'Thank You!')}
              </h3>
              <p className="font-body text-light/50 text-center max-w-sm">
                {t(
                  'თქვენი მოთხოვნა მიღებულია. 24 საათში დაგიკავშირდებით.',
                  'Your request has been received. We\'ll contact you within 24 hours.'
                )}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="btn-outline-brand mt-6 px-6 h-10 text-sm"
              >
                {t('ახალი მოთხოვნა', 'New Request')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { key: 'name', type: 'text', label: t('სახელი', 'Name'), ph: t('თქვენი სახელი', 'Your name'), delay: 0 },
                { key: 'phone', type: 'tel', label: t('ტელეფონი', 'Phone'), ph: '+995 XXX XXX XXX', delay: 60 },
                { key: 'email', type: 'email', label: `${t('ელ-ფოსტა', 'Email')} (${t('სურვილისამებრ', 'optional')})`, ph: 'email@example.com', delay: 120 },
              ].map((f) => (
                <div key={f.key} className="reveal" style={{ transitionDelay: `${0.3 + f.delay / 1000}s` }}>
                  <label className="font-body text-xs text-light/40 mb-2 block">{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.ph}
                    className="input-field"
                    value={(form as any)[f.key]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    required={f.key !== 'email'}
                    maxLength={f.key === 'email' ? 320 : 200}
                  />
                </div>
              ))}

              <div className="grid grid-cols-2 gap-4">
                <div className="reveal" style={{ transitionDelay: '0.48s' }}>
                  <label className="font-body text-xs text-light/40 mb-2 block">{t('სათბურის ზომა', 'Greenhouse Size')}</label>
                  <select
                    className="input-field appearance-none cursor-pointer"
                    value={form.size}
                    onChange={(e) => setForm({ ...form, size: e.target.value })}
                    required
                  >
                    <option value="" disabled>{t('აირჩიეთ', 'Select')}</option>
                    {sizes.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="reveal" style={{ transitionDelay: '0.54s' }}>
                  <label className="font-body text-xs text-light/40 mb-2 block">{t('გეგმა', 'Plan')}</label>
                  <select
                    className="input-field appearance-none cursor-pointer"
                    value={form.plan}
                    onChange={(e) => setForm({ ...form, plan: e.target.value })}
                  >
                    <option value="" disabled>{t('აირჩიეთ', 'Select')}</option>
                    {planOptions.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>

              <div className="reveal" style={{ transitionDelay: '0.6s' }}>
                <label className="font-body text-xs text-light/40 mb-2 block">{t('შეტყობინება', 'Message')} ({t('სურვილისამებრ', 'optional')})</label>
                <textarea
                  rows={4}
                  className="input-field resize-none"
                  placeholder={t('დაწერეთ შეტყობინება...', 'Write your message...')}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  maxLength={5000}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full h-14 text-base font-medium reveal disabled:opacity-60"
                style={{ transitionDelay: '0.66s' }}
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <Loader2 size={18} className="animate-spin" />
                    {t('იგზავნება...', 'Sending...')}
                  </span>
                ) : (
                  t('მოთხოვნის გაგზავნა →', 'Send Request →')
                )}
              </button>
              <p className="font-body text-[13px] text-light/35 text-center">
                🔒 {t('თქვენი მონაცემები დაცულია.', 'Your information is protected.')}
              </p>
            </form>
          )}

          {/* Contact details */}
          <div className="space-y-8 reveal" style={{ transitionDelay: '0.3s' }}>
            {[
              { label: t('ტელეფონი / PHONE', 'PHONE'), value: '+995 XXX XXX XXX' },
              { label: t('ელ-ფოსტა / EMAIL', 'EMAIL'), value: 'info@agrosmart.ge' },
              { label: t('მდებარეობა / LOCATION', 'LOCATION'), value: t('თბილისი, საქართველო', 'Tbilisi, Georgia') },
              { label: t('სამუშაო საათები / HOURS', 'HOURS'), value: t('ორშ–პარ: 9:00–18:00', 'Mon–Fri: 9:00–18:00') },
            ].map((item, i) => (
              <div key={i}>
                <p className="section-label text-xs mb-1">{item.label}</p>
                <p className="font-display text-2xl text-light">{item.value}</p>
              </div>
            ))}

            <a
              href="https://wa.me/995XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-brand w-full h-12 flex items-center justify-center gap-2 text-sm"
            >
              <MessageCircle size={18} />
              {t('WhatsApp-ზე დაწერა', 'Message on WhatsApp')}
            </a>

            <div className="flex gap-4 pt-2">
              {['Facebook', 'Instagram', 'LinkedIn'].map((s) => (
                <a key={s} href="#" className="font-body text-sm text-light/50 hover:text-light transition-colors">
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Photo strip */}
      <div className="relative h-[300px] overflow-hidden">
        <img
          src="/wp4631140.png"
          alt="Tomatoes growing in greenhouse"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(10,26,15,1) 0%, transparent 40%, rgba(10,26,15,1) 100%)' }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="font-display italic text-2xl md:text-[32px] text-light/80 text-center px-6">
            {t('ყველა სათბური იმსახურებს ჭკვიანურ მომავალს.', 'Every greenhouse deserves a smarter future.')}
          </p>
        </div>
      </div>
    </section>
  );
}
