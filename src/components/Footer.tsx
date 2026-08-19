import { Link } from 'react-router-dom';
import { Car, Phone, MapPin, Clock, Star, ShieldCheck } from 'lucide-react';

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="p-2 bg-white/10 rounded-lg">
                <Car className="w-5 h-5 text-sky-400" />
              </span>
              <span className="text-white font-black text-lg tracking-tight">
                Hunt Auto Spa
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              St. Petersburg's premier mobile automotive spa specializing in multi-stage paint
              correction, long-lasting ceramic coatings, and eco-friendly organic interior
              detailing.
            </p>
            <div className="flex items-center gap-3 mt-4 text-xs">
              <span className="flex items-center gap-1 text-yellow-400 font-bold">
                <Star className="w-4 h-4 fill-yellow-400" /> 5.0 Google Rating
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-300 font-semibold">100% Mobile Service</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Our Specialty Services
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/paint-correction" className="hover:text-sky-400">Multi-Stage Paint Correction</Link></li>
              <li><Link to="/ceramic-coating" className="hover:text-sky-400">Pro Ceramic Coating Protection</Link></li>
              <li><Link to="/mobile-detailing" className="hover:text-sky-400">Mobile &amp; Eco/Organic Detailing</Link></li>
              <li><Link to="/schedule" className="hover:text-sky-400">Online Scheduling System</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Hours &amp; Service Area
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>St. Petersburg, FL &amp; Surrounding Tampa Bay Area (We Come to You!)</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  Monday – Saturday
                  <br />
                  9:00 AM – 6:00 PM
                </span>
              </li>
              <li className="text-amber-400 font-semibold pl-6">Sunday: Closed</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Direct Contact
            </h4>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Need a custom quote for your supercar, luxury vehicle, or boat? Reach out directly
              to Nate!
            </p>
            <a
              href="tel:9524658214"
              className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 hover:bg-white/10 transition-colors mb-4"
            >
              <span className="p-2 bg-blue-600 rounded-lg shrink-0">
                <Phone className="w-4 h-4 text-white" />
              </span>
              <span>
                <span className="block text-xs text-slate-400">Call / Text Owner</span>
                <span className="block text-white font-bold">(952) 465-8214</span>
              </span>
            </a>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" /> Fully Licensed &amp; Insured Mobile Operator
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} Hunt Auto Spa. All rights reserved. St. Petersburg, FL.</p>
          <div className="flex items-center gap-4">
            <Link to="/mobile-detailing" className="hover:text-sky-400">Organic Steam Detailing</Link>
            <Link to="/schedule" className="hover:text-sky-400">Book Appointment</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
