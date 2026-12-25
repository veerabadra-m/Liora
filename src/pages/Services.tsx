import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { useServices } from '@/hooks/useContent';

const headerImg = 'https://images.pexels.com/photos/7195806/pexels-photo-7195806.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function Services() {
  const { services, loading, error } = useServices();

  return (
    <div>
      <PageHeader
        eyebrow="Our Services"
        title="Crafted Rituals of"
        italic="Beauty"
        description="Nine signature services, each delivered with personalised care and professional artistry."
        image={headerImg}
      />

      <section className="section-pad py-20 md:py-28">
        {error && (
          <p className="text-center text-sm text-error py-16">Something went wrong loading services. Please refresh the page.</p>
        )}
        {loading && !error && <p className="text-center text-sm text-taupe-500 py-16">Loading services…</p>}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((s, i) => (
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
                <div className="pt-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-normal">{s.name}</h2>
                    <span className="text-taupe-400 group-hover:text-rose-400 transition-colors duration-500">
                      <ArrowRight size={20} strokeWidth={1.5} className="transition-transform duration-500 ease-luxe group-hover:translate-x-1.5" />
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-espresso-500 leading-relaxed">{s.description}</p>
                  <div className="mt-4 flex items-center gap-4 text-[11px] tracking-widest2 uppercase text-taupe-500">
                    <span>{s.duration}</span>
                    <span className="w-1 h-1 rounded-full bg-champagne-300" />
                    <span>{s.price_note}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-espresso-900 section-pad py-16 md:py-20 text-center">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-light text-ivory-100">
            Not sure where to <em className="text-rose-300">begin?</em>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-4 text-ivory-100/75 text-sm max-w-md mx-auto">Book a consultation and our team will design the right ritual for you.</p>
        </Reveal>
        <Reveal delay={200}>
          <Link to="/book" className="btn-outline mt-8">
            Book a Consultation
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
