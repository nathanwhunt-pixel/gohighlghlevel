import { Link } from 'react-router-dom';
import { Sparkles, Shield, Leaf, Droplets, Gem, Car, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Sparkles,
    title: 'Multi-Stage Paint Correction',
    description:
      'Machine polishing removes swirls, oxidation & scratches to restore true showroom gloss.',
    color: 'bg-blue-600',
    to: '/mobile-detailing',
  },
  {
    icon: Shield,
    title: 'Ceramic Coating',
    description:
      'Multi-year hydrophobic ceramic protection that shields your paint from the Florida sun.',
    color: 'bg-slate-900',
    to: '/ceramic-coating',
  },
  {
    icon: Leaf,
    title: 'Organic Interior Steam',
    description:
      'Plant-based, non-toxic steam detailing that deep cleans and sanitizes naturally.',
    color: 'bg-emerald-600',
    to: '/mobile-detailing',
  },
  {
    icon: Droplets,
    title: 'Hand Wash & Wax',
    description:
      'Gentle two-bucket hand wash with premium wax for a durable, streak-free shine.',
    color: 'bg-sky-600',
    to: '/mobile-detailing',
  },
  {
    icon: Gem,
    title: 'Exotic & Luxury Detailing',
    description:
      'Specialized care for high-end and exotic vehicles — trusted by McLaren & Porsche owners.',
    color: 'bg-indigo-600',
    to: '/mobile-detailing',
  },
  {
    icon: Car,
    title: 'Full Mobile Convenience',
    description:
      'We arrive fully equipped to your home or office — no drop-off, no waiting rooms.',
    color: 'bg-slate-700',
    to: '/schedule',
  },
];

export const ServicesGrid = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Full-Spectrum Automotive Detailing
          </h2>
          <p className="mt-4 text-slate-600 text-base leading-relaxed">
            From precision paint correction to multi-year ceramic protection, every service is
            delivered mobile — right to your driveway.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.title}
              to={service.to}
              className="group bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
            >
              <div className={`inline-flex p-3 rounded-xl ${service.color} text-white mb-4`}>
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">{service.title}</h3>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">{service.description}</p>
              <div className="mt-4 flex items-center gap-1.5 text-blue-600 font-bold text-sm">
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
