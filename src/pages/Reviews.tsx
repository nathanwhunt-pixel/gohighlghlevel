import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ReviewsSection } from '@/components/ReviewsSection';
import { Star } from 'lucide-react';

const Reviews = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Navbar />

      <section className="bg-slate-950 text-white py-16 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-1.5 text-yellow-400 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-yellow-400" />
            ))}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            5-Star Rated, Client Approved
          </h1>
          <p className="mt-4 text-slate-300 text-base md:text-lg">
            See why St. Petersburg & Tampa Bay trust Hunt Auto Spa with everything from daily
            drivers to exotics.
          </p>
        </div>
      </section>

      <ReviewsSection />

      <Footer />
    </div>
  );
};

export default Reviews;
