import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useSalonSettings } from '@/hooks/useContent';

export default function Footer() {
  const { settings } = useSalonSettings();
  const hours = settings.businessHours ?? [];

  return (
    <footer className="bg-espresso-900 text-ivory-100">
      <div className="section-pad py-16 md:py-20 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-flex bg-ivory-100 p-2 mb-5">
            <img src="/liora-logo.webp" alt="LIORA Beauty Studio" className="h-14 w-auto max-w-[190px] object-contain" />
          </div>          <p className="text-[10px] tracking-[0.18em] uppercase text-rose-200 mb-4">
            {settings.tagline}
          </p>
          <p className="text-sm text-ivory-100/70 leading-relaxed max-w-xs">
            {settings.description ||
              'A premium beauty destination dedicated to celebrating individuality and creating unforgettable experiences.'}
          </p>
          <div className="flex items-center gap-4 mt-6">
            {settings.instagram && (
              <a href={settings.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-ivory-100/70 hover:text-rose-300 transition-colors duration-300">
                <Instagram size={20} strokeWidth={1.5} />
              </a>
            )}
          </div>
        </div>

        <div>
          <p className="eyebrow !text-ivory-100/50 mb-5">Explore</p>
          <ul className="space-y-3 text-sm">
            {[
              ['Home', '/'],
              ['About Us', '/about'],
              ['Services', '/services'],
              ['Bridal', '/bridal'],
              ['Gallery', '/gallery'],
              ['Contact', '/contact'],
            ].map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="text-ivory-100/70 hover:text-rose-300 transition-colors duration-300">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow !text-ivory-100/50 mb-5">Services</p>
          <ul className="space-y-3 text-sm">
            {[
              ['Bridal Makeup', '/services/bridal-makeup'],
              ['Engagement Makeup', '/services/engagement-makeup'],
              ['Hair Styling', '/services/hair-styling'],
              ['Facial Treatments', '/services/facial-treatments'],
              ['Pre-Bridal Packages', '/services/pre-bridal-packages'],
            ].map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="text-ivory-100/70 hover:text-rose-300 transition-colors duration-300">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow !text-ivory-100/50 mb-5">Visit Us</p>
          <ul className="space-y-4 text-sm text-ivory-100/70">
            <li className="flex items-start gap-3">
              <MapPin size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-rose-300" />
              <span>{settings.address || 'Address available soon'}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-rose-300" />
              <span>{settings.phone || 'Phone available soon'}</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-rose-300" />
              <span>{settings.email || 'Email available soon'}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-rose-300" />
              <div className="space-y-1">
                {hours.map((h) => (
                  <p key={h.days}>
                    {h.days}: {h.hours}
                  </p>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory-100/10">
        <div className="section-pad py-6">
          <p className="text-xs text-ivory-100/50">&copy; {new Date().getFullYear()} LIORA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

