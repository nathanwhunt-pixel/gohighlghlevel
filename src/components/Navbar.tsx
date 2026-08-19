import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, Calendar, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Paint Correction', to: '/paint-correction' },
  { label: 'Ceramic Coating', to: '/ceramic-coating' },
  { label: 'Mobile Detailing', to: '/mobile-detailing' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="p-2 bg-blue-600 rounded-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </span>
            <span className="text-white font-black text-lg sm:text-xl tracking-tight">
              Hunt Auto Spa
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors ${
                    isActive ? 'text-sky-400' : 'text-slate-300 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:9524658214">
              <Button
                variant="outline"
                className="border-slate-700 bg-transparent text-white hover:bg-slate-800 font-bold gap-2"
              >
                <Phone className="w-4 h-4 text-sky-400" /> (952) 465-8214
              </Button>
            </a>
            <Link to="/schedule">
              <Button className="bg-blue-600 hover:bg-blue-500 font-bold gap-2">
                <Calendar className="w-4 h-4" /> Book Now
              </Button>
            </Link>
          </div>

          <button
            className="lg:hidden text-white p-2"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950 px-4 pb-6 pt-2">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-3 text-sm font-semibold border-b border-slate-900 ${
                    isActive ? 'text-sky-400' : 'text-slate-300'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <a href="tel:9524658214" className="w-full">
              <Button
                variant="outline"
                className="w-full border-slate-700 bg-transparent text-white hover:bg-slate-800 font-bold gap-2"
              >
                <Phone className="w-4 h-4 text-sky-400" /> (952) 465-8214
              </Button>
            </a>
            <Link to="/schedule" className="w-full" onClick={() => setOpen(false)}>
              <Button className="w-full bg-blue-600 hover:bg-blue-500 font-bold gap-2">
                <Calendar className="w-4 h-4" /> Book Now
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
