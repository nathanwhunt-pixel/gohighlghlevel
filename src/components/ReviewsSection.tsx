import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Dunedin MF',
    text: 'Glad I enjoyed the organic products and steam cleaning process! My interior has never smelled this fresh, and I have kids who love to make messes.',
    rating: 5,
  },
  {
    name: 'Marcus T.',
    text: 'Nate corrected years of swirl marks on my McLaren and laid down a ceramic coating that beads water like nothing I have seen. True craftsman.',
    rating: 5,
  },
  {
    name: 'Priya S.',
    text: 'Booked online in under a minute and Hunt Auto Spa showed up right on time to my office. The mobile convenience alone is worth it, but the results are next level.',
    rating: 5,
  },
  {
    name: 'James R.',
    text: 'Daily driver Tacoma looks better than the day I bought it. Fair pricing, professional, and genuinely cares about the outcome.',
    rating: 5,
  },
];

export const ReviewsSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 bg-yellow-100 text-yellow-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            Google Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Trusted by St. Pete & Tampa Bay
          </h2>
          <div className="mt-4 flex items-center justify-center gap-1.5 text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400" />
            ))}
            <span className="ml-2 text-slate-900 font-bold text-lg">5.0</span>
            <span className="text-slate-500 text-sm">on Google</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex flex-col"
            >
              <Quote className="w-6 h-6 text-blue-300 mb-3" />
              <div className="flex items-center gap-1 text-yellow-400 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400" />
                ))}
              </div>
              <p className="text-slate-700 text-sm leading-relaxed flex-1">"{review.text}"</p>
              <p className="mt-4 text-xs font-bold text-slate-900">— {review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
