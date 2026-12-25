import { useState, useEffect, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Clock, Sparkles } from 'lucide-react';
import { Reveal, ImgReveal, ParallaxImage } from '@/components/Reveal';
import { useServices } from '@/hooks/useContent';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { services, loading } = useServices();
  const service = services.find((s) => s.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-sm text-taupe-500">Loading service…</div>;
  }

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center section-pad">
        <p className="eyebrow mb-4">Not Found</p>
        <h1 className="text-4xl font-light">This service is no longer available.</h1>
        <Link to="/services" className="btn-primary mt-8">
          Back to Services
        </Link>
      </div>
    );
  }

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[62vh] min-h-[440px] overflow-hidden">
        <ParallaxImage src={service.image_url} alt={service.name} className="absolute inset-0" speed={0.08} />
        <div className="absolute inset-0 bg-espresso-900/55" />
        <div className="relative h-full section-pad flex flex-col justify-end pb-14">
          <Reveal>
            <p className="eyebrow !text-ivory-100/80 mb-4">{service.tagline}</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-ivory-100 text-4xl sm:text-5xl md:text-6xl font-light">{service.name}</h1>
          </Reveal>
        </div>
      </section>

      {/* Body */}
      <section className="section-pad py-16 md:py-24">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow mb-5">The Experience</p>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-lg md:text-xl font-light leading-[1.8] text-espresso-700">{service.long_description}</p>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-10 space-y-4">
                {['Personal consultation before we begin', 'Premium, skin-kind professional products', 'A calm, private and unhurried studio setting'].map((point) => (
                  <div key={point} className="flex items-start gap-3 text-sm text-espresso-500">
                    <Sparkles size={16} strokeWidth={1.5} className="mt-0.5 text-rose-400 shrink-0" />
                    {point}
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={300}>
              <Link to="/book" className="btn-primary mt-10">
                Book This Service
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <ImgReveal src={service.image_url} alt={service.name} className="aspect-[3/4] w-full" eager />
            <div className="mt-8 space-y-5 border-t border-espresso-900/10 pt-8">
              <div className="flex items-center gap-4">
                <Clock size={18} strokeWidth={1.5} className="text-rose-400" />
                <div>
                  <p className="eyebrow">Duration</p>
                  <p className="text-sm mt-1">{service.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Sparkles size={18} strokeWidth={1.5} className="text-rose-400" />
                <div>
                  <p className="eyebrow">Pricing</p>
                  <p className="text-sm mt-1">{service.price_note}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-champagne-100/60 section-pad py-16 md:py-24">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-light">
            You May Also <em className="text-rose-400">Love</em>
          </h2>
          <Link to="/services" className="hidden sm:inline-flex items-center gap-2 text-[11px] tracking-widest2 uppercase text-taupe-500 hover:text-espresso-900 transition-colors">
            <ArrowLeft size={14} strokeWidth={1.5} /> All Services
          </Link>
        </div>
        <div className="grid sm:grid-cols-3 gap-6 lg:gap-8">
          {related.map((s, i) => (
            <Reveal key={s.slug} delay={i * 120}>
              <Link to={`/services/${s.slug}`} className="group block">
                <div className="overflow-hidden">
                  <img src={s.image_url} alt={s.name} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-110" />
                </div>
                <h3 className="font-serif text-xl mt-4">{s.name}</h3>
                <span className="mt-2 inline-flex items-center gap-2 text-[11px] tracking-widest2 uppercase text-taupe-500 group-hover:text-espresso-900 transition-colors duration-500">
                  Explore <ArrowRight size={14} strokeWidth={1.5} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
