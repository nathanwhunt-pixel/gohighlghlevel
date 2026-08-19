import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Leaf, Phone, Calendar, ArrowLeft, Star, CheckCircle2 } from 'lucide-react';

const benefits = [
  {
    title: 'Plant-Derived, Non-Toxic Formulas',
    description: 'Allergen-free cleaning products that are safe for children, pets, and sensitive skin.',
  },
  {
    title: '300°F High-Heat Steam Extraction',
    description: 'Super-heated vapor deep-sanitizes seats, carpets, and air ducts without chemical residue.',
  },
  {
    title: 'Odor, Spill & Bacteria Removal',
    description: 'Lifts stubborn odors, food spills, pet hair, and bacteria from every surface naturally.',
  },
  {
    title: 'Safe for Exotic & Fine Leather',
    description: 'Gentle enough for supercar interiors, yet powerful enough for daily-driver messes.',
  },
];

const MobileDetailing = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Navbar />

      <section className="bg-slate-950 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-semibold mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs md:text-sm font-bold px-4 py-2 rounded-full mb-6 uppercase tracking-wider">
            <Leaf className="w-4 h-4" /> Eco-Friendly Organic Detailing
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight max-w-3xl">
            Mobile Auto Detailing &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-500">
              Organic Steam Clean
            </span>
          </h1>

          <p className="mt-6 text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed">
            Experience the ultimate convenience of shop-level detailing delivered directly to your
            doorstep. We use plant-derived, non-toxic organic products and steam extraction.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link to="/schedule">
              <Button className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-black text-base px-8 py-7 rounded-2xl shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-3">
                <Calendar className="w-5 h-5" /> Book Mobile Service
              </Button>
            </Link>
            <a href="tel:9524658214">
              <Button
                variant="outline"
                className="w-full sm:w-auto border-slate-700 hover:border-slate-500 bg-slate-900/80 text-white hover:bg-slate-800 font-bold text-base px-6 py-7 rounded-2xl flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5 text-emerald-400" /> Direct Line: (952) 465-8214
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Why Organic Products &amp; High-Heat Steam?
            </h2>
            <p className="mt-5 text-slate-600 leading-relaxed">
              Conventional car detailing products often leave chemical residues and overwhelming
              synthetic perfumes inside your cabin. Prolonged exposure to these airborne fumes can
              cause headaches or irritate allergies.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Nate's organic steam process uses super-heated vapor at 300°F combined with
              plant-based enzyme cleaners. This deep sanitizes door panels, cup holders, leather
              pores, and floor mats while leaving a fresh, natural interior environment.
            </p>

            <div className="mt-6 bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
              <div className="flex items-center gap-1 text-yellow-400 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400" />
                ))}
              </div>
              <p className="text-sm italic text-slate-700 leading-relaxed">
                "This used car that had never been detailed before I bought it is finally looking
                fresh & clean thanks to Nate. All the little nooks are debris free, seats &
                carpets are steam cleaned. Totally appreciate the organic products!"
              </p>
              <p className="mt-2 text-xs font-bold text-emerald-700">
                — Dunedin MF (Verified Google Review)
              </p>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 aspect-[4/5] bg-slate-800">
            <img
              src="https://vibe.filesafe.space/1787104428593896518/assets/d1bae56a-e81f-44f9-9499-31a5f6d15838.png"
              alt="Clean luxury interior with organic detailing products"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Key Benefits of Mobile Organic Detailing
            </h2>
            <p className="mt-3 text-slate-600">
              Maximum convenience meets healthy, safe cleaning science.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-white border border-slate-200 rounded-2xl p-6 flex gap-4">
                <span className="p-2.5 bg-emerald-600 text-white rounded-xl shrink-0 h-fit">
                  <CheckCircle2 className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">{b.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-emerald-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-black">
            Give your interior a healthy, organic reset
          </h2>
          <p className="mt-3 text-emerald-100">
            Schedule your mobile organic detail across St. Petersburg &amp; Tampa Bay.
          </p>
          <Link to="/schedule">
            <Button className="mt-8 bg-slate-900 hover:bg-slate-950 text-white font-extrabold text-base px-8 py-6 rounded-xl">
              Schedule Service Now
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MobileDetailing;
