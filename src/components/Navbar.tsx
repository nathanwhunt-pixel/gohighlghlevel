import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Calendar, MapPin, Clock, Star, Car } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Paint Correction', to: '/paint-correction' },
  { label: 'Ceramic Coating', to: '/ceramic-coating' },
  { label: 'Mobile Detailing', to: '/mobile-detailing' },
  { label: 'Schedule Service', to: '/schedule' },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-blue-600 text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="hidden sm:flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Serving St. Petersburg, FL &amp; Tampa Bay Area
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Mon–Sat: 9:00 AM – 6:00 PM
            </span>
          </div>
          <span className="sm:hidden flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" /> St. Petersburg &amp; Tampa Bay
          </span>
          <span className="flex items-center gap-1.5 bg-white/15 px-2.5 py-1 rounded-full font-semibold shrink-0">
            <Star className="w-3.5 h-3.5 fill-white" /> 5.0 Rated Mobile Spa
          </span>
        </div>
      </div>

      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <span className="p-2 bg-slate-950 rounded-lg">
                <Car className="w-5 h-5 text-sky-400" />
              </span>
              <span className="text-slate-900 font-black text-lg sm:text-xl tracking-tight">
                Hunt Auto Spa
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                      isActive ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:text-slate-900'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <Link to="/schedule">
                <Button className="bg-blue-600 hover:bg-blue-500 font-bold gap-2 rounded-xl">
                  <Calendar className="w-4 h-4" /> Book Appointment
                </Button>
              </Link>
            </div>

            <button
              className="lg:hidden text-slate-900 p-2"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pb-6 pt-2">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `py-3 text-sm font-semibold border-b border-slate-100 ${
                      isActive ? 'text-blue-600' : 'text-slate-700'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-4">
              <Link to="/schedule" className="w-full" onClick={() => setOpen(false)}>
                <Button className="w-full bg-blue-600 hover:bg-blue-500 font-bold gap-2 rounded-xl">
                  <Calendar className="w-4 h-4" /> Book Appointment
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
