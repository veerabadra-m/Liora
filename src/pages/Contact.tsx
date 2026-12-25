import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  MessageCircle,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { useSalonSettings } from '@/hooks/useContent';
import { whatsappUrl, bookingMessage } from '@/services/content';

const headerImg = 'https://images.pexels.com/photos/7750114/pexels-photo-7750114.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function Contact() {
  const { settings } = useSalonSettings();

  return (
    <div>
      <PageHeader
        eyebrow="Contact Us"
        title="We Would Love to"
        italic="Hear From You"
        description="Questions, occasion planning or a simple hello — reach us on WhatsApp or visit the studio."
        image={headerImg}
      />

      <section className="section-pad py-16 md:py-24">
        <div className="max-w-3xl mx-auto">
          <div className="text-center">
            <Reveal>
              <div className="flex items-center justify-center gap-3 mb-5">
                <img
                  src="/liora-icon.png"
                  alt="LIORA"
                  className="w-10 h-10 object-contain"
                />
                <p className="eyebrow">Get in Touch</p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="text-4xl md:text-5xl font-light">
                Let&rsquo;s <em className="text-rose-400">Talk</em>
              </h2>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-6 mx-auto text-espresso-500 leading-[1.8] max-w-xl">
                The quickest way to reach us is WhatsApp — we reply personally,
                usually within a few hours during business hours.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <a
                href={whatsappUrl(bookingMessage({}))}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-8 inline-flex"
              >
                <MessageCircle size={16} strokeWidth={1.5} />
                Chat on WhatsApp
              </a>
            </Reveal>
          </div>

          <Reveal delay={350}>
            <div className="mt-14 md:mt-16 border-t border-espresso-900/10 pt-10">
              <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
                <div className="text-center">
                  <MapPin
                    size={22}
                    strokeWidth={1.5}
                    className="text-rose-400 mx-auto mb-3"
                  />
                  <p className="eyebrow mb-2">Studio</p>
                  <p className="text-sm text-espresso-700 leading-7">
                    {settings.address}
                  </p>
                </div>

                <div className="text-center">
                  <Phone
                    size={22}
                    strokeWidth={1.5}
                    className="text-rose-400 mx-auto mb-3"
                  />
                  <p className="eyebrow mb-2">Phone</p>
                  <p className="text-sm text-espresso-700">
                    {settings.phone}
                  </p>
                </div>

                <div className="text-center">
                  <Mail
                    size={22}
                    strokeWidth={1.5}
                    className="text-rose-400 mx-auto mb-3"
                  />
                  <p className="eyebrow mb-2">Email</p>
                  <p className="text-sm text-espresso-700 break-all">
                    {settings.email}
                  </p>
                </div>

                <div className="text-center">
                  <Clock
                    size={22}
                    strokeWidth={1.5}
                    className="text-rose-400 mx-auto mb-3"
                  />
                  <p className="eyebrow mb-3">Business Hours</p>
                  <div className="space-y-2">
                    {settings.businessHours.map((h) => (
                      <p
                        key={h.days}
                        className="text-sm text-espresso-700 flex justify-between gap-4 max-w-xs mx-auto"
                      >
                        <span>{h.days}</span>
                        <span className="text-taupe-500">{h.hours}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-6 mt-12 pt-8 border-t border-espresso-900/10">
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="text-taupe-500 hover:text-rose-400 transition-colors duration-300"
                >
                  <Instagram size={22} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
