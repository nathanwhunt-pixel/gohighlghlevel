import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import {
  Sparkles,
  Phone,
  Calendar,
  ArrowLeft,
  Star,
  CheckCircle2,
  ClipboardCheck,
  Droplets,
  Wand2,
  Gem,
} from 'lucide-react';

const benefits = [
  {
    title: 'Eliminates 85% to 95%+ Paint Defects',
    description:
      'Removes deep swirl marks, spiderwebbing, light scratches, water spot etching, and buffer trails caused by cheap automatic car washes.',
  },
  {
    title: 'Restores Deep Color & Mirror Reflections',
    description:
      'Removes hazy oxidation layers from clear coat so metallic flakes pop and solid dark colors achieve a true deep wet reflection.',
  },
  {
    title: 'Essential Foundation for Ceramic Coatings',
    description:
      'Applying ceramic coating over unpolished paint seals in swirl marks permanently. Paint correction ensures a perfect glass finish first.',
  },
  {
    title: 'Maximizes Luxury & Sports Vehicle Resale',
    description:
      'Whether preparing a McLaren, Porsche, Lexus, or daily vehicle for sale or show, restored paint dramatically boosts appraisal value.',
  },
];

const steps = [
  {
    number: '01',
    icon: ClipboardCheck,
    title: 'Inspection & Wash',
    description: 'Full paint inspection under LED lighting followed by a thorough decontamination wash.',
  },
  {
    number: '02',
    icon: Droplets,
    title: 'Clay Bar Decontamination',
    description: 'Bonded contaminants, tar, and rail dust are removed so the surface is glass-smooth.',
  },
  {
    number: '03',
    icon: Wand2,
    title: 'Multi-Stage Machine Polish',
    description: 'Dual-action polishing levels the clear coat in stages to remove swirls and oxidation.',
  },
  {
    number: '04',
    icon: Gem,
    title: 'Finish Polish & Inspection',
    description: 'A final jeweling pass maximizes gloss, then every panel is inspected in direct light.',
  },
];

const PaintCorrection = () => {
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

          <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/40 text-blue-300 text-xs md:text-sm font-semibold px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-sky-400" /> Specialty Service #1
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight max-w-3xl">
            Mobile Paint Correction &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
              Swirl Removal
            </span>
          </h1>

          <p className="mt-6 text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed">
            Bring faded, scratched, or swirled paint back to a flawless mirror reflection. Nate
            brings professional dual-action polishing equipment right to your driveway in St.
            Petersburg, FL.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link to="/schedule">
              <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-black text-base px-8 py-7 rounded-2xl shadow-xl shadow-blue-600/30 flex items-center justify-center gap-3">
                <Calendar className="w-5 h-5" /> Schedule Paint Correction
              </Button>
            </Link>
            <a href="tel:9524658214">
              <Button
                variant="outline"
                className="w-full sm:w-auto border-slate-700 hover:border-slate-500 bg-slate-900/80 text-white hover:bg-slate-800 font-bold text-base px-6 py-7 rounded-2xl flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5 text-sky-400" /> Direct Line: (952) 465-8214
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Why Does Your Vehicle Need Paint Correction?
            </h2>
            <p className="mt-5 text-slate-600 leading-relaxed">
              Over time, automated brush car washes, improper drying towels, and environmental
              pollutants create thousands of microscopic scratches called "swirl marks." These
              refract light unevenly, making your car look dull, faded, and aged.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Regular car wax merely masks these defects temporarily. Paint correction physically
              levels the clear coat by microns to eliminate the scratch walls forever.
            </p>

            <div className="mt-6 bg-slate-50 border border-slate-200 rounded-2xl p-5">
              <div className="flex items-center gap-1 text-yellow-400 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400" />
                ))}
              </div>
              <p className="text-sm italic text-slate-700 leading-relaxed">
                "Nate did a terrific job communicating prior to his paint correction on my 2014
                Lexus. He brought it back to life. Excellent work and the car shines again!"
              </p>
              <p className="mt-2 text-xs font-bold text-slate-500">
                — Steve Aasgaard (Verified Google Review)
              </p>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 aspect-[4/5] bg-slate-800">
            <img
              src="https://vibe.filesafe.space/1787104428593896518/assets/63201255-7f3e-488c-9e08-a09e26e563fa.png"
              alt="Mobile paint correction machine polishing"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Key Benefits of Paint Correction
            </h2>
            <p className="mt-3 text-slate-600">
              Precision polishing yields long-lasting visual and protective advantages.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-white border border-slate-200 rounded-2xl p-6 flex gap-4">
                <span className="p-2.5 bg-blue-600 text-white rounded-xl shrink-0 h-fit">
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

      <section className="py-16 md:py-20 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-blue-400 text-xs font-bold uppercase tracking-widest">
              Our Proven Process
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-black">How Nate Restores Your Paint</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 relative"
              >
                <span className="absolute top-4 right-5 text-3xl font-black text-white/10">
                  {step.number}
                </span>
                <span className="inline-flex p-3 rounded-xl bg-blue-600 text-white mb-4">
                  <step.icon className="w-5 h-5" />
                </span>
                <h3 className="font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-black">
            Ready to eliminate swirl marks for good?
          </h2>
          <p className="mt-3 text-sky-100">
            Schedule your mobile paint correction across St. Petersburg &amp; Tampa Bay.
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

export default PaintCorrection;
