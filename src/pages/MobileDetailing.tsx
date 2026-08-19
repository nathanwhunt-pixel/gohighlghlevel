import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Leaf, CheckCircle, Calendar, Droplets, Wind, Car } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: 'Organic Steam Interior',
    description: 'Plant-derived, non-toxic steam detailing that sanitizes seats, carpets, and air ducts naturally.',
  },
  {
    icon: Droplets,
    title: 'Hand Wash & Wax',
    description: 'Gentle two-bucket wash method with premium carnauba wax for a lasting, streak-free shine.',
  },
  {
    icon: Wind,
    title: 'Odor & Allergen Removal',
    description: 'High-heat thermal extraction lifts stubborn odors, pet hair, and bacteria from every surface.',
  },
  {
    icon: Car,
    title: '100% Mobile Convenience',
    description: 'We bring our own water, power, and equipment straight to your home or office — no drop-off required.',
  },
];

const MobileDetailing = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Navbar />

      <section className="bg-slate-950 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            <Leaf className="w-4 h-4" /> Mobile Detailing
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight max-w-3xl">
            Shop-Quality Detailing, Delivered To Your Driveway
          </h1>
          <p className="mt-4 text-slate-300 text-base md:text-lg max-w-2xl">
            From precision paint correction to organic interior steam cleaning, we bring every tool
            and product needed to transform your vehicle — no drop-off required.
          </p>
          <Link to="/schedule">
            <Button className="mt-8 bg-blue-600 hover:bg-blue-500 font-black text-base px-8 py-6 rounded-xl gap-2">
              <Calendar className="w-5 h-5" /> Schedule This Service
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="inline-flex p-3 rounded-xl bg-blue-600 text-white mb-4">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">{f.title}</h3>
                <p className="mt-2 text-slate-600 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Why Organic Steam Cleaning?</h2>
            <div className="mt-6 space-y-3">
              {[
                'Plant-derived, non-toxic, allergen-free cleaning formulas',
                '300°F high-heat steam thermal extraction for deep sanitization',
                'Removes stubborn odors, food spills, dog hair & bacteria',
                'Safe for children, pets, and fine leather interiors',
              ].map((point) => (
                <div key={point} className="flex items-center gap-3 text-sm text-slate-700">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 aspect-[4/5] bg-slate-100">
            <img
              src="https://vibe.filesafe.space/1787104428593896518/assets/d1bae56a-e81f-44f9-9499-31a5f6d15838.png"
              alt="Organic steam interior detailing on a vehicle interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MobileDetailing;
