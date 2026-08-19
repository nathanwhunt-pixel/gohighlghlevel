import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ReviewsSection } from '@/components/ReviewsSection';
import { ServicesGrid } from '@/components/ServicesGrid';
import { Link } from 'react-router-dom';
import { Sparkles, Shield, Leaf, Calendar, Phone, CheckCircle, Award, Star, ArrowRight, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Index = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-slate-950 text-white overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://vibe.filesafe.space/1787104428593896518/assets/63201255-7f3e-488c-9e08-a09e26e563fa.png"
            alt="Hunt Auto Spa Luxury Car Detailing"
            className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/40 text-blue-300 text-xs md:text-sm font-semibold px-4 py-2 rounded-full mb-6 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-sky-400" />
              St. Petersburg's Premier Mobile Automotive Spa
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none">
              Mobile Paint Correction & <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">Ceramic Protection</span>
            </h1>

            <p className="mt-6 text-slate-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed">
              We bring shop-quality precision paint restoration, multi-year ceramic hydrophobic coatings, and non-toxic organic steam detailing straight to your home or office in St. Pete & Tampa.
            </p>

            {/* Key Service Chips */}
            <div className="mt-8 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-xl text-xs md:text-sm font-medium border border-white/10">
                <CheckCircle className="w-4 h-4 text-sky-400" /> Multi-Stage Paint Correction
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-xl text-xs md:text-sm font-medium border border-white/10">
                <Shield className="w-4 h-4 text-sky-400" /> Multi-Year Ceramic Coatings
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-xl text-xs md:text-sm font-medium border border-white/10">
                <Leaf className="w-4 h-4 text-emerald-400" /> Eco & Organic Interior Steam
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link to="/schedule">
                <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-black text-base px-8 py-7 rounded-2xl shadow-xl shadow-blue-600/30 flex items-center justify-center gap-3 transition-transform active:scale-95">
                  <Calendar className="w-5 h-5" /> Schedule Online (Mon–Sat)
                </Button>
              </Link>
              <a href="tel:9524658214">
                <Button variant="outline" className="w-full sm:w-auto border-slate-700 hover:border-slate-500 bg-slate-900/80 text-white hover:bg-slate-800 font-bold text-base px-6 py-7 rounded-2xl flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5 text-sky-400" /> Direct Line: (952) 465-8214
                </Button>
              </a>
            </div>

            {/* Social Proof Bar */}
            <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-wrap items-center gap-6 text-slate-400 text-xs sm:text-sm">
              <div className="flex items-center gap-1.5 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400" />
                ))}
                <span className="font-bold text-white ml-1">5.0 Star Rated</span>
              </div>
              <span className="hidden sm:inline">•</span>
              <div>McLaren, Porsche & Daily Driver Approved</div>
              <span className="hidden sm:inline">•</span>
              <div className="flex items-center gap-1 text-slate-300">
                <MapPin className="w-4 h-4 text-sky-400" /> St. Petersburg, FL
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Nate / Hunt Auto Spa */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-blue-50/50 border border-blue-100">
              <div className="p-3 bg-blue-600 text-white rounded-xl shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">Master Detailing</h4>
                <p className="text-slate-600 text-xs mt-1">Obsessive precision on every paint finish and interior seam.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="p-3 bg-slate-900 text-white rounded-xl shrink-0">
                <MapPin className="w-6 h-6 text-sky-400" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">100% Mobile Service</h4>
                <p className="text-slate-600 text-xs mt-1">We bring water, power, and equipment to your home or work.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100">
              <div className="p-3 bg-emerald-600 text-white rounded-xl shrink-0">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">Organic Steam Clean</h4>
                <p className="text-slate-600 text-xs mt-1">Plant-based, non-toxic products safe for children & pets.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="p-3 bg-slate-900 text-white rounded-xl shrink-0">
                <Clock className="w-6 h-6 text-sky-400" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">Mon – Sat: 9am – 6pm</h4>
                <p className="text-slate-600 text-xs mt-1">Easy online booking with guaranteed arrival windows.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Grid */}
      <ServicesGrid />

      {/* Organic Detailing Highlight Spotlight Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                <Leaf className="w-4 h-4" /> Eco-Friendly Organic Detailing
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Pure Organic Steam Interior Restoration
              </h2>
              <p className="mt-4 text-slate-300 text-base leading-relaxed">
                Most detailing shops flood your cabin with harsh petroleum chemicals and synthetic perfumes. At Hunt Auto Spa, we offer specialized organic steam detailing that purifies seats, carpets, and air ducts naturally.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Plant-derived, non-toxic, allergen-free cleaning formulas</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>300°F high-heat steam thermal extraction for deep sanitization</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Removes stubborn odors, food spills, dog hair & bacteria</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Ideal for exotic interiors, fine leather, and families with kids</span>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <Link to="/mobile-detailing">
                  <Button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-6 rounded-xl flex items-center gap-2">
                    Learn Organic Benefits <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/schedule">
                  <Button variant="outline" className="border-slate-700 text-slate-200 hover:bg-white/10 font-bold px-6 py-6 rounded-xl">
                    Book Mobile Steam
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-800 aspect-[4/5] bg-slate-800">
                <img
                  src="https://vibe.filesafe.space/1787104428593896518/assets/d1bae56a-e81f-44f9-9499-31a5f6d15838.png"
                  alt="Clean Luxury Interior with Organic Detailing Products"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white text-slate-900 p-5 rounded-2xl shadow-2xl max-w-xs hidden sm:block border border-slate-200">
                <div className="flex items-center gap-1 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-xs font-bold text-slate-900 mt-2">5.0 Rated on Google</p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Real reviews from Hunt Auto Spa customers across St. Pete & Tampa Bay
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Real Section */}
      <ReviewsSection />

      {/* CTA Bottom Banner */}
      <section className="py-16 bg-blue-600 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-black">Ready For a Showroom Transformation?</h2>
          <p className="text-sky-100 mt-3 text-base md:text-lg max-w-2xl mx-auto">
            Book your appointment online in under 60 seconds. Servicing St. Petersburg & Tampa Bay area Monday through Saturday.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/schedule">
              <Button className="w-full sm:w-auto bg-slate-900 hover:bg-slate-950 text-white font-extrabold text-base px-8 py-6 rounded-xl shadow-lg">
                Schedule Service (Mon-Sat 9AM-6PM)
              </Button>
            </Link>
            <a href="tel:9524658214">
              <Button className="w-full sm:w-auto bg-white text-blue-900 hover:bg-slate-100 font-extrabold text-base px-8 py-6 rounded-xl">
                Call / Text Nate directly
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
