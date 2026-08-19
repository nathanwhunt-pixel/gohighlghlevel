import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Shield, CheckCircle, Calendar, Sun, Droplets, Gem } from 'lucide-react';

const benefits = [
  {
    icon: Shield,
    title: 'Multi-Year Protection',
    description: 'A durable ceramic layer bonds to your paint, guarding against scratches and contaminants for years.',
  },
  {
    icon: Sun,
    title: 'UV & Oxidation Resistance',
    description: 'Blocks harmful UV rays that cause fading and oxidation under the intense Florida sun.',
  },
  {
    icon: Droplets,
    title: 'Hydrophobic Beading',
    description: 'Water and grime sheet right off, making every future wash faster and easier.',
  },
  {
    icon: Gem,
    title: 'Showroom Gloss',
    description: 'A deep, glass-like shine that enhances your paint\'s color and depth long after application.',
  },
];

const CeramicCoating = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Navbar />

      <section className="relative bg-slate-950 text-white overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 z-0">
          <img
            src="https://vibe.filesafe.space/1787104428593896518/assets/63201255-7f3e-488c-9e08-a09e26e563fa.png"
            alt="Ceramic coated vehicle paint with deep gloss finish"
            className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="inline-flex items-center gap-1.5 bg-blue-600/20 text-blue-300 border border-blue-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            <Shield className="w-4 h-4" /> Ceramic Coating
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight max-w-3xl">
            Multi-Year Ceramic Protection For Your Paint
          </h1>
          <p className="mt-4 text-slate-300 text-base md:text-lg max-w-2xl">
            After a full multi-stage paint correction, we apply a professional-grade ceramic coating
            that keeps your vehicle looking freshly detailed for years, not weeks.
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
            {benefits.map((b) => (
              <div key={b.title} className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="inline-flex p-3 rounded-xl bg-slate-900 text-white mb-4">
                  <b.icon className="w-6 h-6 text-sky-400" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">{b.title}</h3>
                <p className="mt-2 text-slate-600 text-sm leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">The Ceramic Coating Process</h2>
          <div className="mt-6 space-y-3">
            {[
              'Thorough hand wash and decontamination wash',
              'Multi-stage machine paint correction to remove imperfections',
              'Surface prep with isopropyl alcohol panel wipe',
              'Professional-grade ceramic coating application and cure',
            ].map((point, i) => (
              <div key={point} className="flex items-center gap-3 text-sm text-slate-700">
                <CheckCircle className="w-5 h-5 text-blue-600 shrink-0" />
                <span><span className="font-bold text-slate-900">Step {i + 1}:</span> {point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CeramicCoating;
