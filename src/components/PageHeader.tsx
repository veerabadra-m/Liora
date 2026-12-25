import { Reveal, ImgReveal } from './Reveal';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  italic?: string;
  description?: string;
  image: string;
}

export default function PageHeader({ eyebrow, title, italic, description, image }: PageHeaderProps) {
  return (
    <section className="relative h-[52vh] min-h-[380px] md:h-[60vh] overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-espresso-900/55" />
      <div className="relative h-full section-pad flex flex-col justify-end pb-14 md:pb-20">
        <Reveal>
          <p className="eyebrow !text-ivory-100/80 mb-4">{eyebrow}</p>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="text-ivory-100 text-4xl sm:text-5xl md:text-6xl font-light max-w-3xl">
            {title} {italic && <em className="text-rose-300">{italic}</em>}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={200}>
            <p className="mt-5 max-w-xl text-sm md:text-base text-ivory-100/80 leading-relaxed">{description}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export { ImgReveal };
