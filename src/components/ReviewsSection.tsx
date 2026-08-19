import { Star, ThumbsUp } from 'lucide-react';

const reviews = [
  {
    initial: 'D',
    color: 'bg-emerald-600',
    name: 'Dunedin MF',
    meta: '5 reviews • 4 photos',
    time: '1 month ago',
    rating: 5,
    tag: 'Organic products & steam cleaning',
    text: "This used car that had never been detailed before I bought it is finally looking fresh & clean thanks to Nate\u{1F64C} All the little nooks are debris free, seats & carpets are steam cleaned, trunk is vacuumed & neat. Totally appreciate the organic products and steam-cleaning process!",
    reply:
      "Thank you so much for the kind review! I really enjoyed working on your vehicle and talking with you. I'm happy I could get it looking fresh again. I appreciate you trusting me with your car, and I'm glad you enjoyed the organic products and steam-cleaning process. Looking forward to seeing you again!",
  },
  {
    initial: 'S',
    color: 'bg-blue-600',
    name: 'Steve Aasgaard',
    meta: '2 reviews',
    time: '3 months ago',
    rating: 5,
    tag: '2014 Lexus Paint Correction',
    text: 'Nate did a terrific job communicating with me prior to his paint correction and detailing he did on my 2014 Lexus. He brought it back to life. Excellent work and the car shines again. I highly recommend Nate.',
    reply:
      "Thank you so much for the review Steve! It was fun talking to you and reviving your car's paint!",
  },
  {
    initial: 'T',
    color: 'bg-purple-600',
    name: 'Tate Westin',
    meta: '2 reviews',
    time: '10 months ago',
    rating: 5,
    tag: 'Flawless McLaren Supercar Detail',
    text: 'Nate is an upstanding guy who really cares about his customers. I had him work on my McLaren recently and it looked flawless afterwards. A great option in the Tampa area if you are looking for quality work + wanting to support a smaller business in the works - 10/10 would recommend\u{1F44D}',
    reply: null,
  },
];

export const ReviewsSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Trusted by Car Enthusiasts &amp; Everyday Drivers Across St. Pete
          </h2>
          <p className="mt-4 text-slate-600 text-base leading-relaxed">
            See why McLaren owners, daily commuters, and Florida locals give Nate and Hunt Auto
            Spa 5-star ratings for paint correction, ceramic coatings, and mobile organic
            detailing.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-14 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-1 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400" />
              ))}
            </div>
            <p className="mt-1 text-2xl font-black text-slate-900">4.8 / 5.0</p>
            <p className="text-sm text-slate-500">Based on 29+ Google Reviews</p>
          </div>
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-5 py-3 rounded-xl transition-colors shrink-0"
          >
            View All Reviews on Google Maps
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-10 h-10 rounded-full ${review.color} text-white font-bold flex items-center justify-center shrink-0`}
                >
                  {review.initial}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-900 text-sm">{review.name}</p>
                  <p className="text-xs text-slate-500">{review.meta}</p>
                </div>
                <span className="text-xs text-slate-400 shrink-0">{review.time}</span>
              </div>

              <div className="flex items-center gap-1 text-yellow-400 mt-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400" />
                ))}
              </div>
              <span className="inline-block mt-2 w-fit bg-blue-50 text-blue-700 text-[11px] font-bold px-2.5 py-1 rounded-full">
                {review.tag}
              </span>

              <p className="mt-3 text-slate-700 text-sm leading-relaxed flex-1">"{review.text}"</p>

              {review.reply && (
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-blue-600">
                    <ThumbsUp className="w-3.5 h-3.5" /> Response from Nate (Owner):
                  </p>
                  <p className="mt-1.5 text-xs italic text-slate-500 leading-relaxed">
                    "{review.reply}"
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
