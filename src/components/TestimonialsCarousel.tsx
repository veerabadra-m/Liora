import { useRef, useEffect, useState } from 'react';
import { Star, ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import type { Testimonial } from '@/services/content';

export default function TestimonialsCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const count = testimonials.length;

  useEffect(() => {
    if (count < 2) return;
    timer.current = setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [count]);

  if (count === 0) return null;
  const current = testimonials[index];

  const go = (dir: number) => {
    if (timer.current) clearInterval(timer.current);
    setIndex((i) => (i + dir + count) % count);
  };

  return (
    <div className="relative max-w-3xl mx-auto text-center px-2">
      <Quote size={40} strokeWidth={1} className="mx-auto text-champagne-300 mb-8" />
      <div key={current.customer_name} className="animate-[fadeIn_0.8s_ease-luxe]">
        <div className="flex justify-center gap-1 mb-6">
          {Array.from({ length: current.rating }).map((_, i) => (
            <Star key={i} size={16} className="fill-rose-400 text-rose-400" />
          ))}
        </div>
        <blockquote className="font-serif text-2xl md:text-3xl font-light italic leading-relaxed text-espresso-900">
          “{current.review}”
        </blockquote>
        <div className="mt-8 flex items-center justify-center gap-4">
          {current.photo_url && (
            <img
              src={current.photo_url}
              alt={current.customer_name}
              loading="lazy"
              className="w-12 h-12 rounded-full object-cover border border-champagne-200"
            />
          )}
          <div className="text-left">
            <p className="text-sm font-medium tracking-wide">{current.customer_name}</p>
            <p className="text-[11px] tracking-widest2 uppercase text-taupe-500">LIORA Client</p>
          </div>
        </div>
      </div>

      {count > 1 && (
        <div className="mt-10 flex items-center justify-center gap-6">
          <button onClick={() => go(-1)} aria-label="Previous review" className="p-2 text-taupe-500 hover:text-espresso-900 transition-colors duration-300">
            <ArrowLeft size={20} strokeWidth={1.5} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.customer_name}
                onClick={() => {
                  if (timer.current) clearInterval(timer.current);
                  setIndex(i);
                }}
                aria-label={`Go to review ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-espresso-900' : 'w-1.5 bg-espresso-900/25 hover:bg-espresso-900/50'}`}
              />
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="Next review" className="p-2 text-taupe-500 hover:text-espresso-900 transition-colors duration-300">
            <ArrowRight size={20} strokeWidth={1.5} />
          </button>
        </div>
      )}
    </div>
  );
}
