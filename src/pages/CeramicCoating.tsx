import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Shield, Phone, Calendar, ArrowLeft, Star, Droplets } from 'lucide-react';

const benefits = [
  {
    title: 'Extreme Hydrophobic Water Beading',
    description:
      'Liquid technology creates a ultra-slick surface that causes water, mud, and road grime to roll right off, making maintenance washing effortless.',
  },
  {
    title: 'UV Ray & Oxidation Defense',
    description:
      "Florida's intense sun slowly bakes and oxidizes clear coat. Ceramic coating acts as a sacrificial barrier against UV fading.",
  },
  {
    title: 'Chemical & Environmental Stain Resistance',
    description:
      'Protects paint from acidic bird droppings, lovebug splatter, tree sap, and harsh road salt, preventing permanent etching into clear coat.',
  },
  {
    title: 'Multi-Year Glass-Like Gloss',
    description:
      'Ditch monthly wax applications forever. Ceramic nano-structure bonds directly with paint molecules for years of showroom reflection.',
  },
];

const faqs = [
  {
    q: 'How long does ceramic coating last compared to regular car wax?',
    a: 'Traditional wax melts away in Florida heat after 4 to 8 weeks. Professional ceramic coatings molecularly bond to clear coat and last anywhere from 2 to 5+ years depending on package tier.',
  },
  {
    q: 'Do you perform paint correction before ceramic coating?',
    a: 'Yes! Ceramic coating seals whatever state your paint is currently in. Nate thoroughly clay bars and polishes the paint to remove swirl marks before applying the coating.',
  },
  {
    q: 'Can ceramic coating be applied at my house in St. Pete?',
    a: 'Absolutely! As a mobile auto spa, Nate sets up shade canopy and specialized lighting in your driveway or garage for a dust-free application process.',
  },
];

const CeramicCoating = () => {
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
            <Shield className="w-4 h-4 text-sky-400" /> Specialty Service #2
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight max-w-3xl">
            Multi-Year Ceramic{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
              Coating Protection
            </span>
          </h1>

          <p className="mt-6 text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed">
            After a full multi-stage paint correction, we apply a professional-grade ceramic
            coating that keeps your vehicle looking freshly detailed for years, not weeks.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link to="/schedule">
              <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-black text-base px-8 py-7 rounded-2xl shadow-xl shadow-blue-600/30 flex items-center justify-center gap-3">
                <Calendar className="w-5 h-5" /> Schedule Ceramic Coating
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
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 aspect-[4/5] bg-slate-800 order-2 lg:order-1">
            <img
              src="https://vibe.filesafe.space/1787104428593896518/assets/63201255-7f3e-488c-9e08-a09e26e563fa.png"
              alt="Ceramic coating hydrophobic water beading"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Why Does Your Vehicle Need Ceramic Coating?
            </h2>
            <p className="mt-5 text-slate-600 leading-relaxed">
              A ceramic coating is a liquid polymer that chemically bonds with your factory clear
              coat, forming a semi-permanent protective layer that regular wax simply can't match.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              In Florida's harsh sun, salt air, and unpredictable storms, that layer is the
              difference between paint that looks new for years and paint that fades within
              months.
            </p>

            <div className="mt-6 bg-slate-50 border border-slate-200 rounded-2xl p-5">
              <div className="flex items-center gap-1 text-yellow-400 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400" />
                ))}
              </div>
              <p className="text-sm italic text-slate-700 leading-relaxed">
                "Nate corrected years of swirl marks on my McLaren and laid down a ceramic coating
                that beads water like nothing I've seen. True craftsman."
              </p>
              <p className="mt-2 text-xs font-bold text-slate-500">
                — Tate Westin (Verified Google Review)
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Key Benefits of Ceramic Coating
            </h2>
            <p className="mt-3 text-slate-600">
              Why ceramic technology is the gold standard for vehicle protection.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-white border border-slate-200 rounded-2xl p-6 flex gap-4">
                <span className="p-2.5 bg-blue-600 text-white rounded-xl shrink-0 h-fit">
                  <Droplets className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">{b.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{b.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 bg-slate-950 rounded-3xl p-6 sm:p-10">
            <h3 className="text-2xl font-black text-white text-center mb-8">
              Frequently Asked Questions
            </h3>
            <div className="space-y-4 max-w-2xl mx-auto">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-white/5 border border-white/10 rounded-2xl p-5">
                  <p className="font-bold text-sky-400">{faq.q}</p>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-black">
            Protect your investment with multi-year ceramic armor
          </h2>
          <p className="mt-3 text-sky-100">
            Schedule your mobile ceramic service across St. Petersburg &amp; Tampa!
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

export default CeramicCoating;
