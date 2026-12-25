import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Sparkles, CalendarDays, MessageCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { Reveal, ImgReveal, ParallaxImage } from '@/components/Reveal';
import { useServices, useSalonSettings } from '@/hooks/useContent';
import { whatsappUrl, bookingMessage } from '@/services/content';

const heroImg = 'https://images.pexels.com/photos/29368877/pexels-photo-29368877.jpeg?auto=compress&cs=tinysrgb&w=1920';
const storyImg = 'https://images.pexels.com/photos/9157350/pexels-photo-9157350.jpeg?auto=compress&cs=tinysrgb&w=1200';
const detailImg = 'https://images.pexels.com/photos/32501704/pexels-photo-32501704.jpeg?auto=compress&cs=tinysrgb&w=900';

const journey = [
  { icon: MessageCircle, title: 'Consultation', text: 'We meet, we listen. Your outfit, venue, rituals and personal style shape the plan.' },
  { icon: CalendarDays, title: 'Trial Session', text: 'A relaxed trial to perfect your look in advance — no surprises on the day.' },
  { icon: Sparkles, title: 'Pre-Bridal Rituals', text: 'Optional skin and hair programs sequenced across the weeks before your wedding.' },
  { icon: Heart, title: 'The Day', text: 'On your morning, we arrive early, work calmly and stay until every detail is finished.' },
];

export default function Bridal() {
  const { services } = useServices();
  const { settings } = useSalonSettings();
  const bridalServices = services.filter((s) => s.is_bridal);

  return (
    <div>
      <PageHeader
        eyebrow="The Bridal Experience"
        title="Your Special Day."
        italic="Your Unforgettable Glow."
        description="From the first consultation to the final finishing touch, experience personalised bridal beauty designed around your vision."
        image={heroImg}
      />

      {/* Story */}
      <section className="section-pad py-20 md:py-32">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow mb-5">Bridal at LIORA</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="text-4xl md:text-5xl font-light">
                One morning. <em className="text-rose-400">A lifetime of photographs.</em>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-7 space-y-5 text-espresso-500 leading-[1.8] max-w-lg">
                <p>
                  Bridal beauty is the work we are most loved for. It is also the work we take most seriously —
                  because your wedding photographs will carry this day for the rest of your life.
                </p>
                <p>
                  Our bridal artists specialise in looks that honour tradition and flatter the camera: luminous
                  skin, expressive eyes and finishes that hold through long ceremonies, tears and celebrations
                  alike.
                </p>
                <p>Every bridal booking includes a consultation, a full trial, and a calm, private morning at the studio or on location.</p>
              </div>
            </Reveal>
            <Reveal delay={300}>
              <Link to="/book" className="btn-primary mt-9">
                Book Bridal Consultation
              </Link>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 relative">
            <ImgReveal src={storyImg} alt="Indian bride portrait" className="aspect-[3/4] w-full" />
            <div className="hidden md:block absolute -bottom-10 -left-10 w-44 border-8 border-ivory-100 shadow-xl">
              <ImgReveal src={detailImg} alt="Bridal henna and jewellery" delay={250} className="aspect-square" />
            </div>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-champagne-100/60 section-pad py-20 md:py-28">
        <div className="text-center mb-16">
          <Reveal>
            <p className="eyebrow mb-4">How It Works</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-4xl md:text-5xl font-light">
              Your Bridal <em className="text-rose-400">Journey</em>
            </h2>
          </Reveal>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {journey.map((j, i) => (
            <Reveal key={j.title} delay={i * 120}>
              <div className="text-center px-2">
                <div className="w-14 h-14 mx-auto rounded-full border border-espresso-900/15 bg-white flex items-center justify-center mb-5">
                  <j.icon size={22} strokeWidth={1.25} className="text-rose-400" />
                </div>
                <p className="font-serif italic text-champagne-300 text-lg mb-1">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="font-serif text-xl font-normal mb-3">{j.title}</h3>
                <p className="text-sm text-espresso-500 leading-relaxed">{j.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bridal services */}
      <section className="section-pad py-20 md:py-28">
        <div className="text-center mb-14">
          <Reveal>
            <p className="eyebrow mb-4">Bridal Services</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-4xl md:text-5xl font-light">
              Every Look, <em className="text-rose-400">Considered</em>
            </h2>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {bridalServices.map((s, i) => (
            <Reveal key={s.slug} delay={i * 120}>
              <Link to={`/services/${s.slug}`} className="group block">
                <div className="overflow-hidden">
                  <img
                    src={s.image_url}
                    alt={s.name}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-110"
                  />
                </div>
                <div className="pt-6">
                  <h3 className="font-serif text-2xl font-normal">{s.name}</h3>
                  <p className="mt-2 text-sm text-espresso-500 leading-relaxed">{s.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[11px] tracking-widest2 uppercase text-taupe-500 group-hover:text-espresso-900 transition-colors duration-500">
                    Explore Service <ArrowRight size={14} strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative h-[55vh] min-h-[400px] overflow-hidden">
        <ParallaxImage src="https://images.pexels.com/photos/35963152/pexels-photo-35963152.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="Bride in red saree" className="absolute inset-0" speed={0.08} />
        <div className="absolute inset-0 bg-espresso-900/60" />
        <div className="relative h-full section-pad flex flex-col items-center justify-center text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-ivory-100 max-w-2xl">
              Let us plan your <em className="text-rose-300">bridal beauty</em> together.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <div className="flex flex-col sm:flex-row gap-4 mt-9">
              <Link to="/book" className="btn-outline bg-ivory-100 !text-espresso-900 hover:bg-champagne-200">
                Book Your Appointment
              </Link>
              <a
                href={whatsappUrl(bookingMessage({ service: 'Bridal Makeup' }))}
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                <MessageCircle size={16} strokeWidth={1.5} /> Chat on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
