import { Link } from 'react-router-dom';
import { Sparkles, Phone, Mail, MapPin, Clock, Star } from 'lucide-react';

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="p-2 bg-blue-600 rounded-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </span>
              <span className="text-white font-black text-lg tracking-tight">
                Hunt Auto Spa
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Mobile paint correction, ceramic coating & organic interior
              detailing serving St. Petersburg & Tampa Bay.
            </p>
            <div className="flex items-center gap-1 mt-4 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400" />
              ))}
              <span className="text-white text-xs font-bold ml-1">5.0 Rated</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/paint-correction" className="hover:text-sky-400">Paint Correction</Link></li>
              <li><Link to="/ceramic-coating" className="hover:text-sky-400">Ceramic Coating</Link></li>
              <li><Link to="/mobile-detailing" className="hover:text-sky-400">Mobile Detailing</Link></li>
              <li><Link to="/mobile-detailing" className="hover:text-sky-400">Organic Steam Interior</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/reviews" className="hover:text-sky-400">Reviews</Link></li>
              <li><Link to="/contact" className="hover:text-sky-400">Contact</Link></li>
              <li><Link to="/schedule" className="hover:text-sky-400">Schedule Online</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Get In Touch
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a href="tel:9524658214" className="hover:text-sky-400">(952) 465-8214</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a href="mailto:huntautospa@gmail.com" className="hover:text-sky-400">huntautospa@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                St. Petersburg, FL
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-sky-400 shrink-0" />
                Mon – Sat: 9am – 6pm
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} Hunt Auto Spa. All rights reserved.</p>
          <p>St. Petersburg & Tampa Bay, FL — Mobile Automotive Detailing</p>
        </div>
      </div>
    </footer>
  );
};
