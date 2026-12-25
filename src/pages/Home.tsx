import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useServices } from '@/hooks/useContent';
import { Reveal, ImgReveal, ParallaxImage } from '@/components/Reveal';

const heroImg =
  'https://images.pexels.com/photos/36519701/pexels-photo-36519701.jpeg?auto=compress&cs=tinysrgb&w=1920';
const bridalImg =
  'https://images.pexels.com/photos/13802630/pexels-photo-13802630.jpeg?auto=compress&cs=tinysrgb&w=1920';
const ctaImg =
  'https://images.pexels.com/photos/7750114/pexels-photo-7750114.jpeg?auto=compress&cs=tinysrgb&w=1920';

const whyItems = [
  { title: 'Personalised Beauty Experiences', text: 'Every appointment begins with you \u2014 your features, your story, your vision.' },
  { title: 'Professional Beauty Services', text: 'Trained artists and stylists delivering consistently refined results.' },
  { title: 'Attention to Detail', text: 'From the first brushstroke to the final pin, nothing is rushed.' },
  { title: 'Premium Products', text: 'Trusted, skin-kind professional products selected for lasting finishes.' },
  { title: 'Comfortable Environment', text: 'A calm, private studio designed to feel like a retreat.' },
  { title: 'Individual Care', text: 'Unhurried one-to-one sessions, never an assembly line.' },
];

export default function Home() {
  const { services } = useServices();
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    setHeroLoaded(true);
  }, []);

  const featuredServices = services.slice(0, 6);

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative h-screen min-h-[560px] overflow-hidden">
        <div
          className="absolute inset-0 transition-transform duration-[8000ms] ease-out"
          style={{ transform: heroLoaded ? 'scale(1.08)' : 'scale(1)' }}
        >
          <img src={heroImg} alt="Bride with elegant makeup" className="w-full h-full object-cover object-[50%_30%]" />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso-900/60 via-espresso-900/35 to-espresso-900/70" />
        </div>

        <div className="relative h-full flex flex-col items-center justify-center text-center section-pad">
          <p
            className={`eyebrow !text-ivory-100/85 transition-all duration-1000 ease-luxe ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            The Art of Beauty &amp; Self-Care
          </p>
          <h1
            className={`mt-6 text-ivory-100 font-light text-[13vw] sm:text-7xl md:text-8xl lg:text-[6.5rem] leading-[1.02] transition-all duration-1000 ease-luxe delay-150 ${
              heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Beauty That
            <br />
            <em className="text-rose-300">Feels Like You.</em>
          </h1>
          <p
            className={`mt-7 max-w-xl text-sm md:text-base text-ivory-100/85 leading-relaxed transition-all duration-1000 ease-luxe delay-300 ${
              heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Discover a personalised beauty experience where elegance, artistry and self-care come together.
          </p>
          <div
            className={`mt-10 flex flex-col sm:flex-row gap-4 transition-all duration-1000 ease-luxe delay-[450ms] ${
              heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Link to="/services" className="btn-outline">
              Explore Our Services
            </Link>
            <Link to="/book" className="btn-outline border-espresso-900/0 bg-ivory-100 !text-espresso-900 hover:bg-champagne-200">
              Book Your Appointment
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ivory-100/70 animate-bounce" aria-hidden="true">
          <svg width="20" height="32" viewBox="0 0 20 32" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M10 1v26M4 21l6 6 6-6" />
          </svg>
        </div>
      </section>
      {/* ===== BRAND INTRO ===== */}
      <section className="section-pad py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="w-full lg:col-span-7">
            <Reveal>
              <p className="eyebrow mb-5">Welcome to LIORA</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="text-4xl md:text-5xl lg:text-[3.4rem] font-light">
                A Little More <em className="text-rose-400">Beauty.</em>
                <br />
                A Lot More <em className="text-rose-400">You.</em>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-7 text-espresso-500 leading-[1.8] max-w-3xl">
                LIORA is a beauty destination dedicated to celebrating individuality, enhancing natural beauty and
                creating unforgettable experiences. Every visit is a quiet ritual â€” unhurried, personal and entirely
                yours.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-10 flex flex-wrap gap-10">
                <div>
                  <p className="font-serif text-4xl text-espresso-900">9+</p>
                  <p className="eyebrow mt-1">Signature Services</p>
                </div>
                <div>
                  <p className="font-serif text-4xl text-espresso-900">1:1</p>
                  <p className="eyebrow mt-1">Personal Care</p>
                </div>
                <div>
                  <p className="font-serif text-4xl text-espresso-900">100%</p>
                  <p className="eyebrow mt-1">Premium Products</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={400}>
              <Link to="/about" className="group inline-flex items-center gap-3 mt-10 text-[11px] tracking-widest2 uppercase font-medium text-espresso-900">
                Our Story
                <ArrowRight size={16} strokeWidth={1.5} className="transition-transform duration-500 ease-luxe group-hover:translate-x-2" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 flex justify-center items-center">
            <Reveal delay={250}>
              <div className="w-full max-w-[340px] flex items-center justify-center p-5 md:p-8 bg-white/60 border border-espresso-900/10 shadow-[0_20px_60px_rgba(41,33,30,0.06)]">
                <img
                  src="/liora-logo.webp"
                  alt="LIORA logo"
                  className="block w-full max-h-[360px] object-contain"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>


      {/* ===== SERVICES ===== */}
      <section className="bg-champagne-100/60 section-pad py-20 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <Reveal>
              <p className="eyebrow mb-4">What We Do</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="text-4xl md:text-5xl font-light">
                Services, <em className="text-rose-400">Crafted for You</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <Link to="/services" className="btn-outline-dark">
              View All Services
            </Link>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredServices.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 120} className={i % 3 === 1 ? 'lg:mt-14' : ''}>
              <Link to={`/services/${s.slug}`} className="group block">
                <div className="overflow-hidden">
                  <img
                    src={s.image_url}
                    alt={s.name}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-110"
                  />
                </div>
                <div className="pt-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl font-normal">{s.name}</h3>
                    <p className="mt-2 text-sm text-espresso-500 leading-relaxed">{s.description}</p>
                  </div>
                  <span className="mt-1.5 text-taupe-400 group-hover:text-rose-400 transition-colors duration-500">
                    <ArrowRight size={20} strokeWidth={1.5} className="transition-transform duration-500 ease-luxe group-hover:translate-x-1.5" />
                  </span>
                </div>
                <span className="mt-4 inline-block text-[11px] tracking-widest2 uppercase text-taupe-500 group-hover:text-espresso-900 transition-colors duration-500 border-b border-transparent group-hover:border-espresso-900 pb-0.5 transition-all">
                  Explore Service
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== BRIDAL SHOWCASE ===== */}
      <section className="relative h-[85vh] min-h-[540px] overflow-hidden">
        <ParallaxImage src={bridalImg} alt="Indian bride in red saree" className="absolute inset-0" speed={0.08} />
        <div className="absolute inset-0 bg-espresso-900/55" />
        <div className="relative h-full section-pad flex items-center">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow !text-ivory-100/80 mb-5">The Signature Bridal Experience</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-ivory-100 leading-[1.1]">
                Your Special Day.
                <br />
                Your <em className="text-rose-300">Unforgettable Glow.</em>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-ivory-100/85 leading-[1.8] max-w-3xl">
                From the first consultation to the final finishing touch, experience personalised bridal beauty
                designed around your vision.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <Link to="/bridal" className="btn-outline mt-9">
                Discover Bridal Services
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== WHY LIORA ===== */}
      <section className="section-pad py-20 md:py-32">
        <div className="text-center mb-16">
          <Reveal>
            <p className="eyebrow mb-4">Why Choose LIORA</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-4xl md:text-5xl font-light">
              Beautifully <em className="text-rose-400">Considered</em>
            </h2>
          </Reveal>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 max-w-5xl mx-auto">
          {whyItems.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 120}>
              <div className="text-center px-4">
                <p className="font-serif italic text-3xl text-champagne-300 mb-3">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="font-serif text-xl font-normal mb-3">{w.title}</h3>
                <p className="text-sm text-espresso-500 leading-relaxed">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>


      {/* ===== CTA ===== */}
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <ParallaxImage src={ctaImg} alt="LIORA studio interior" className="absolute inset-0" speed={0.08} />
        <div className="absolute inset-0 bg-espresso-900/60" />
        <div className="relative h-full section-pad flex flex-col items-center justify-center text-center">
          <Reveal>
            <p className="eyebrow !text-ivory-100/80 mb-5">Reserve Your Ritual</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-ivory-100">
              Your Beauty Moment <em className="text-rose-300">Starts Here.</em>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 text-ivory-100/85 max-w-md">Take a moment for yourself. Let LIORA make it special.</p>
          </Reveal>
          <Reveal delay={300}>
            <Link to="/book" className="btn-outline mt-9 bg-ivory-100 !text-espresso-900 hover:bg-champagne-200">
              Book Your Appointment
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}





