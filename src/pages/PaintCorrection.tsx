import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Sparkles, CheckCircle, Calendar, Eye, Layers, Gauge, SunMedium } from 'lucide-react';

const benefits = [
  {
    icon: Sparkles,
    title: 'Removes Swirls & Scratches',
    description: 'Machine polishing cuts through fine scratches, swirl marks, and wash-induced marring left by automatic washes and improper drying.',
  },
  {
    icon: SunMedium,
    title: 'Erases Oxidation & Water Spots',
    description: "Restores paint dulled by Florida's intense sun, hard water spotting, and years of environmental exposure.",
  },
  {
    icon: Eye,
    title: 'True Showroom Clarity',
    description: 'Reveals the full depth, color, and gloss your paint had the day it left the factory.',
  },
  {
    icon: Layers,
    title: 'Perfect Ceramic Prep',
    description: 'A corrected surface is essential before ceramic coating — it locks in flawless gloss for years, not just weeks.',
  },
];

const stages = [
  {
    title: '1-Step Enhancement Polish',
    description: 'A single-pass machine polish that boosts gloss and removes light swirls — ideal for well-maintained daily drivers.',
  },
  {
    title: '2-Step Correction',
    description: 'Compound + polish combination that removes moderate scratches, oxidation, and swirl marks for a noticeably deeper finish.',
  },
  {
    title: '3-Stage Full Correction',
    description: 'Our most thorough process — compound, polish, and finishing pass to remove heavy defects and maximize clarity before coating.',
  },
];

const PaintCorrection = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Navbar />

      <section className="relative bg-slate-950 text-white overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 z-0">
          <img
            src="https://vibe.filesafe.space/1787104428593896518/assets/63201255-7f3e-488c-9e08-a09e26e563fa.png"
            alt="Mobile paint correction on a vehicle in St. Petersburg, FL"
            className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="inline-flex items-center gap-1.5 bg-blue-600/20 text-blue-300 border border-blue-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4" /> Paint Correction
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight max-w-3xl">
            Mobile Paint Correction That Restores Showroom Gloss
          </h1>
          <p className="mt-4 text-slate-300 text-base md:text-lg max-w-2xl">
            Machine polishing removes swirls, scratches, and oxidation to bring out the true color
            and clarity of your paint — performed right in your driveway.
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
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Benefits of Paint Correction</h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Every vehicle picks up defects over time. Correction reverses the damage before it
              becomes permanent.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="inline-flex p-3 rounded-xl bg-blue-600 text-white mb-4">
                  <b.icon className="w-6 h-6" />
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
          <div className="flex items-center gap-3 mb-6">
            <Gauge className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Correction Levels We Offer</h2>
          </div>
          <div className="space-y-4">
            {stages.map((s, i) => (
              <div key={s.title} className="flex gap-4 bg-slate-50 border border-slate-200 rounded-2xl p-6">
                <div className="shrink-0 w-9 h-9 rounded-full bg-slate-900 text-white font-black flex items-center justify-center text-sm">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{s.title}</h3>
                  <p className="mt-1 text-slate-600 text-sm leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500">
            Not sure which level your paint needs? Call or text and we'll help you choose based on
            your vehicle's age, condition, and goals.
          </p>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-black">Ready to Bring Back the Gloss?</h2>
          <p className="mt-3 text-sky-100">
            Pair paint correction with a ceramic coating to lock in the results for years.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/schedule">
              <Button className="w-full sm:w-auto bg-slate-900 hover:bg-slate-950 text-white font-extrabold text-base px-8 py-6 rounded-xl shadow-lg gap-2">
                <Calendar className="w-5 h-5" /> Schedule Paint Correction
              </Button>
            </Link>
            <Link to="/ceramic-coating">
              <Button variant="outline" className="w-full sm:w-auto border-white/40 bg-white/10 text-white hover:bg-white/20 font-bold text-base px-8 py-6 rounded-xl gap-2">
                <CheckCircle className="w-5 h-5" /> See Ceramic Coating
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PaintCorrection;
