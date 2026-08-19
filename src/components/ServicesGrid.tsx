import { Link } from 'react-router-dom';
import { Sparkles, Shield, Leaf, CheckCircle2, ArrowRight } from 'lucide-react';

const services = [
  {
    tag: 'Specialty #1',
    badge: 'Multi-Stage Swirl & Scratch Elimination',
    icon: Sparkles,
    accent: 'bg-blue-600',
    image:
      'https://vibe.filesafe.space/1787104428593896518/assets/63201255-7f3e-488c-9e08-a09e26e563fa.png',
    title: 'Paint Correction Specialist',
    titleClass: 'text-blue-600',
    description:
      'Precision machine buffing and dual-action polishing that revives deep gloss, removes up to 90%+ of paint defect marks, oxidation, and scratches.',
    benefits: [
      'Removes micro-scratches, swirl marks & buffer trails',
      'Restores factory paint depth and wet-look shine',
      'Essential prep step before ceramic coating application',
      'Increases vehicle resale value significantly',
    ],
    to: '/paint-correction',
  },
  {
    tag: 'Specialty #2',
    badge: 'Multi-Year Hydrophobic Paint Shield',
    icon: Shield,
    accent: 'bg-slate-900',
    image:
      'https://vibe.filesafe.space/1787104428593896518/assets/63201255-7f3e-488c-9e08-a09e26e563fa.png',
    title: 'Ceramic Coating Protection',
    titleClass: 'text-slate-900',
    description:
      'Nano-ceramic liquid glass technology bond with your clear coat to deliver extreme water beading, chemical resistance, UV protection & self-cleaning shine.',
    benefits: [
      'Multi-year protection against Florida UV rays & salt air',
      'Insane hydrophobic water beading & effortless washing',
      'Resists bird droppings, bug splatter, and harsh chemicals',
      'No need to wax your car ever again',
    ],
    to: '/ceramic-coating',
  },
  {
    tag: 'Core Service',
    badge: 'We Come To You + Eco-Friendly Steam Cleaning',
    icon: Leaf,
    accent: 'bg-emerald-600',
    image:
      'https://vibe.filesafe.space/1787104428593896518/assets/d1bae56a-e81f-44f9-9499-31a5f6d15838.png',
    title: 'Mobile Organic Detailing',
    titleClass: 'text-slate-900',
    description:
      'Full interior deep-cleaning with non-toxic, eco-friendly organic products and high-heat steam cleaning. Safe for kids, pets, and luxury upholstery.',
    benefits: [
      '100% Mobile — servicing your driveway in St. Petersburg area',
      'Non-toxic organic interior cleaners with zero chemical fumes',
      'High-temperature steam cleaning for carpet & seat extraction',
      'Pet hair removal, leather conditioning & air sanitization',
    ],
    to: '/mobile-detailing',
  },
];

export const ServicesGrid = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            Precision Automotive Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Craftsmanship Detailing Tailored For St. Pete Drivers
          </h2>
          <p className="mt-4 text-slate-600 text-base leading-relaxed">
            Whether you need showroom-level paint restoration, years of ceramic armor, or healthy
            organic mobile interior cleaning, Hunt Auto Spa delivers perfection.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow duration-200"
            >
              <div className="relative aspect-[4/3]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                <span className="absolute top-4 left-4 bg-white/95 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                  {service.tag}
                </span>
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
                  <span className={`p-1.5 rounded-lg ${service.accent} text-white shrink-0`}>
                    <service.icon className="w-4 h-4" />
                  </span>
                  <span className="text-white text-xs font-bold uppercase tracking-wide leading-tight">
                    {service.badge}
                  </span>
                </div>
              </div>

              <div className="flex-1 flex flex-col p-6">
                <h3 className={`font-black text-xl ${service.titleClass}`}>{service.title}</h3>
                <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                  {service.description}
                </p>

                <p className="mt-5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Key Benefits:
                </p>
                <ul className="mt-3 space-y-2 flex-1">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    to={service.to}
                    className="inline-flex items-center gap-1.5 text-blue-600 font-bold text-sm hover:gap-2.5 transition-all"
                  >
                    Learn Full Benefits <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link to="/schedule">
                    <span className="inline-flex items-center bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold px-4 py-2 rounded-lg transition-colors">
                      Book Service
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
