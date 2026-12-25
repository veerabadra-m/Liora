import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Check, ShieldCheck } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { useServices, useSalonSettings } from '@/hooks/useContent';
import { whatsappUrl, bookingMessage } from '@/services/content';

const headerImg = 'https://images.pexels.com/photos/7195806/pexels-photo-7195806.jpeg?auto=compress&cs=tinysrgb&w=1920';

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  notes: string;
}

export default function Book() {
  const { services } = useServices();
  const { settings } = useSalonSettings();

  const today = new Date().toISOString().split('T')[0];
  const [form, setForm] = useState<FormState>({ name: '', phone: '', email: '', service: '', date: '', notes: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const selectedService = useMemo(() => services.find((s) => s.name === form.service), [services, form.service]);

  const set = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[+]?[0-9][0-9\s\-()]{7,17}$/.test(form.phone.trim())) next.phone = 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (!form.service) next.service = 'Please choose a service.';
    if (!form.date) next.date = 'Please choose a date.';
    else if (form.date < today) next.date = 'Please choose today or a future date.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const waLink = useMemo(
    () =>
      whatsappUrl(
        bookingMessage({
          name: form.name,
          phone: form.phone,
          service: form.service,
          date: form.date,
          notes: form.notes,
        })
      ),
    [form]
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Book Appointment"
        title="Your Beauty Moment"
        italic="Starts Here"
        description="Take a moment for yourself. Tell us what you need , your booking opens directly in WhatsApp, and we confirm personally."
        image={headerImg}
      />

      <section className="section-pad py-16 md:py-24">
        {submitted ? (
          <Reveal>
            <div className="max-w-2xl mx-auto text-center bg-white border border-espresso-900/10 p-10 md:p-14">
              <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center mb-6">
                <Check size={28} strokeWidth={1.5} className="text-success" />
              </div>
              <h2 className="text-3xl md:text-4xl font-light">
                Almost done, <em className="text-rose-400">{form.name.split(' ')[0]}.</em>
              </h2>
              <p className="mt-5 text-espresso-500 leading-[1.8]">
                Your request is ready , tap below to send it to us on WhatsApp. We will confirm your appointment
                personally as soon as we reply.
              </p>
              <div className="mt-8 text-left bg-champagne-100/70 p-6 text-sm space-y-2 max-w-sm mx-auto">
                {[
                  ['Service', form.service],
                  ['Date', form.date],
                ].map(([k, v]) => (
                  <p key={k} className="flex justify-between gap-6">
                    <span className="text-taupe-500 uppercase text-[11px] tracking-widest2">{k}</span>
                    <span className="text-espresso-900">{v}</span>
                  </p>
                ))}
              </div>
              <a href={waLink} target="_blank" rel="noreferrer" className="btn-primary mt-9 w-full sm:w-auto">
                <MessageCircle size={16} strokeWidth={1.5} /> Send Booking on WhatsApp
              </a>
              <div className="mt-6">
                <button onClick={() => setSubmitted(false)} className="text-[11px] tracking-widest2 uppercase text-taupe-500 hover:text-espresso-900 transition-colors">
                  Edit my details
                </button>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="flex items-center gap-3 mb-5">
                  <img src="/liora-logo.webp" alt="LIORA" className="h-16 w-auto max-w-[190px] object-contain" />
<p className="eyebrow">Reserve Your Ritual</p>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="text-4xl md:text-5xl font-light">
                  Book in <em className="text-rose-400">two steps.</em>
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <div className="mt-8 space-y-6 text-sm text-espresso-500 leading-relaxed">
                  <p>Fill in your details. We only ask for what we truly need.</p>
                  <p>Send your booking through WhatsApp and receive a personal confirmation from our team.</p>
                </div>
              </Reveal>
              <Reveal delay={300}>
                <div className="mt-10 flex items-start gap-3 bg-champagne-100/70 p-5 text-xs text-espresso-500 leading-relaxed">
                  <ShieldCheck size={18} strokeWidth={1.5} className="text-rose-400 shrink-0 mt-0.5" />
                  Your details are sent directly to LIORA over WhatsApp and are never stored on this website.
                </div>
              </Reveal>
              <Reveal delay={350}>
                <p className="mt-8 text-xs text-taupe-500">
                  Prefer email? Write to us at{' '}
                  <a href={`mailto:${settings.email}`} className="underline underline-offset-2 hover:text-espresso-900 transition-colors">
                    {settings.email}
                  </a>
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <Reveal delay={150}>
                <form onSubmit={onSubmit} noValidate className="bg-white border border-espresso-900/10 p-7 md:p-10">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="label-field">Full Name *</label>
                      <input id="name" type="text" className="input-field" placeholder="Your name" value={form.name} onChange={(e) => set('name', e.target.value)} />
                      {errors.name && <p className="mt-1.5 text-xs text-error">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="label-field">Phone Number *</label>
                      <input id="phone" type="tel" className="input-field" placeholder="Your phone" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
                      {errors.phone && <p className="mt-1.5 text-xs text-error">{errors.phone}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="email" className="label-field">Email Address *</label>
                      <input id="email" type="email" className="input-field" placeholder="you@example.com" value={form.email} onChange={(e) => set('email', e.target.value)} />
                      {errors.email && <p className="mt-1.5 text-xs text-error">{errors.email}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="service" className="label-field">Select Service *</label>
                      <select id="service" className="input-field" value={form.service} onChange={(e) => set('service', e.target.value)}>
                        <option value="">Choose a service...</option>
                        {services.map((s) => (
                          <option key={s.slug} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                      {errors.service && <p className="mt-1.5 text-xs text-error">{errors.service}</p>}
                      {selectedService && (
                        <p className="mt-2 text-xs text-taupe-500">
                          {selectedService.duration} | {selectedService.price_note}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="date" className="label-field">Preferred Date *</label>
                      <input id="date" type="date" min={today} className="input-field" value={form.date} onChange={(e) => set('date', e.target.value)} />
                      {errors.date && <p className="mt-1.5 text-xs text-error">{errors.date}</p>}
                    </div>
<div className="sm:col-span-2">
                      <label htmlFor="notes" className="label-field">Additional Message</label>
                      <textarea id="notes" rows={4} className="input-field resize-none" placeholder="Occasion, outfit colour, anything we should know..." value={form.notes} onChange={(e) => set('notes', e.target.value)} />
                    </div>
                  </div>
                  <button type="submit" className="btn-primary w-full mt-8">
                    <MessageCircle size={16} strokeWidth={1.5} /> Continue to WhatsApp
                  </button>
                </form>
              </Reveal>
            </div>
          </div>
        )}
      </section>

      <section className="bg-champagne-100/60 section-pad py-14 text-center">
        <Reveal>
          <p className="text-sm text-espresso-500">
            Need help choosing?{' '}
            <Link to="/services" className="underline underline-offset-4 text-espresso-900">
              Browse our services
            </Link>{' '}
            or{' '}
            <Link to="/contact" className="underline underline-offset-4 text-espresso-900">
              contact us
            </Link>
            .
          </p>
        </Reveal>
      </section>
    </div>
  );
}

