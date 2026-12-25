import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Instagram } from 'lucide-react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/bridal', label: 'Bridal' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-luxe ${
        solid ? 'bg-ivory-100/95 backdrop-blur-sm shadow-[0_1px_0_rgba(41,33,30,0.08)]' : 'bg-transparent'
      }`}
    >
      <nav className="section-pad flex items-center justify-between h-16 md:h-20" aria-label="Main navigation">
        <Link to="/" className={`font-serif text-2xl md:text-3xl tracking-[0.25em] transition-colors duration-500 ${solid ? 'text-espresso-900' : 'text-ivory-100'}`}>
          LIORA
        </Link>

        <ul className="hidden lg:flex items-center gap-8 xl:gap-10">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `group relative text-[11px] tracking-widest2 uppercase font-medium transition-colors duration-500 ${
                    solid ? 'text-espresso-900/80 hover:text-espresso-900' : 'text-ivory-100/90 hover:text-white'
                  } ${isActive ? (solid ? 'text-espresso-900' : 'text-white') : ''}`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    <span
                      className={`absolute -bottom-1.5 left-0 h-px bg-current transition-all duration-500 ease-luxe ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Link
            to="/book"
            className={`inline-flex px-6 py-3 text-[11px] tracking-widest2 uppercase font-medium border transition-all duration-500 ease-luxe ${
              solid
                ? 'border-espresso-900 text-espresso-900 hover:bg-espresso-900 hover:text-ivory-100'
                : 'border-ivory-100/80 text-ivory-100 hover:bg-ivory-100 hover:text-espresso-900'
            }`}
          >
            Book Appointment
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className={`lg:hidden p-2 -mr-2 transition-colors duration-500 ${solid ? 'text-espresso-900' : 'text-ivory-100'}`}
        >
          {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        style={{ backgroundColor: "#F7F1E8" }}
        className={`lg:hidden absolute left-0 right-0 top-full z-[60] min-h-[calc(100dvh-4rem)] shadow-xl transition-all duration-500 ease-luxe ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="section-pad pt-10 flex flex-col h-[calc(100%-4rem)]">
          <ul className="space-y-6">
            {links.map((l, i) => (
              <li
                key={l.to}
                style={{ transitionDelay: `${i * 50}ms` }}
                className={`transition-all duration-500 ease-luxe ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `font-serif text-4xl ${isActive ? 'text-[#B76E79] italic' : 'text-[#30241F]'}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-auto pb-10 space-y-6">
            <Link to="/book" className="btn-primary w-full">
              Book Appointment
            </Link>
            <div className="flex items-center gap-5 text-taupe-500">
              <Instagram size={20} strokeWidth={1.5} />
              <span className="text-[11px] tracking-widest2 uppercase">The Art of Beauty</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}



