import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Sparkles, Star, Leaf, Gem, Flower2 } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { Reveal, ImgReveal, ParallaxImage } from '@/components/Reveal';
import { useServices } from '@/hooks/useContent';

const introImg = 'https://images.pexels.com/photos/10954877/pexels-photo-10954877.jpeg?auto=compress&cs=tinysrgb&w=1200';
const studioImg = 'https://images.pexels.com/photos/7750137/pexels-photo-7750137.jpeg?auto=compress&cs=tinysrgb&w=1600';

const values = [
  { icon: Heart, title: 'Individual Care', text: 'You are never a slot in our calendar. Every service is one-to-one and unhurried.' },
  { icon: Gem, title: 'Premium Products', text: 'We choose trusted professional brands that respect skin and hair health.' },
  { icon: Sparkles, title: 'Attention to Detail', text: 'Precision is our love language — in every pleat, pin and brushstroke.' },
  { icon: Leaf, title: 'Comfort First', text: 'A calm, private studio where you can truly relax and be cared for.' },
  { icon: Flower2, title: 'Natural Beauty', text: 'We enhance what is already yours — never mask it.' },
  { icon: Star, title: 'Honest Guidance', text: 'We recommend only what genuinely suits you, your occasion and your budget.' },
];

export default function About() {
  return (
    <div>
      <PageHeader
        eyebrow="About LIORA"
        title="A Studio Built on"
        italic="Care"
        description="The story behind LIORA — a beauty destination where artistry meets individuality."
        image={studioImg}
      />

      <section className="section-pad py-20 md:py-32">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <ImgReveal src={introImg} alt="Woman with natural makeup" className="aspect-[4/5] w-full" />
          </div>
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow mb-5">Our Philosophy</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="text-4xl md:text-5xl font-light">
                Beauty is <em className="text-rose-400">Personal.</em>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-7 space-y-5 text-espresso-500 leading-[1.8] max-w-lg">
                <p>
                  LIORA began with a simple belief: every person who walks through our door deserves to feel seen,
                  understood and beautifully themselves.
                </p>
                <p>
                  We are a team of trained makeup artists, hairstylists and skin therapists who treat beauty as
                  craft — studying faces, respecting features and designing looks around the person, not the trend.
                </p>
                <p>
                  From bridal mornings filled with quiet excitement to restorative spa afternoons, our studio is a
                  space where you can pause, breathe and leave feeling entirely yourself — only more radiant.
                </p>
              </div>
            </Reveal>
            <Reveal delay={300}>
              <Link to="/book" className="btn-primary mt-9">
                Book Your Visit
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-champagne-100/60 section-pad py-20 md:py-28">
        <div className="text-center mb-16">
          <Reveal>
            <p className="eyebrow mb-4">What We Stand For</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-4xl md:text-5xl font-light">
              The LIORA <em className="text-rose-400">Promise</em>
            </h2>
          </Reveal>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={(i % 3) * 120}>
              <div className="bg-white p-8 h-full border border-espresso-900/5 hover:shadow-lg hover:-translate-y-1 transition-all duration-500 ease-luxe">
                <v.icon size={26} strokeWidth={1.25} className="text-rose-400 mb-5" />
                <h3 className="font-serif text-xl font-normal mb-3">{v.title}</h3>
                <p className="text-sm text-espresso-500 leading-relaxed">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative h-[55vh] min-h-[400px] overflow-hidden">
        <ParallaxImage src="https://images.pexels.com/photos/13068377/pexels-photo-13068377.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="LIORA studio interior" className="absolute inset-0" speed={0.08} />
        <div className="absolute inset-0 bg-espresso-900/60" />
        <div className="relative h-full section-pad flex flex-col items-center justify-center text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-ivory-100 max-w-2xl">
              Come as you are. Leave <em className="text-rose-300">more you.</em>
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <Link to="/book" className="btn-outline mt-9">
              Book Your Appointment
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
