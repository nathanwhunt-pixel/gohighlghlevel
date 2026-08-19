import { Star, ExternalLink, ThumbsUp } from 'lucide-react';

const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/place/Hunt+Auto+Spa/@27.9081355,-82.552489,10z/data=!4m8!3m7!1s0x239401ab913025c5:0x382064263753f766!8m2!3d27.9081355!4d-82.552489!9m1!1b1!16s%2Fg%2F11w1ncpk8s';

const highlights = [
  'Precision, showroom-quality paint correction',
  'Multi-year ceramic coating that beads and repels water',
  'Organic steam interior detailing safe for kids & pets',
  'On-time, fully mobile service across St. Pete & Tampa Bay',
];

export const ReviewsSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 bg-yellow-100 text-yellow-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            Google Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Trusted by St. Pete & Tampa Bay
          </h2>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-12 text-center">
          <div className="flex items-center justify-center gap-1.5 text-yellow-400 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-yellow-400" />
            ))}
          </div>
          <p className="text-4xl font-black text-slate-900">5.0</p>
          <p className="mt-1 text-slate-600 text-sm font-semibold">
            Rated 5 stars on Google by real Hunt Auto Spa customers
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-xl mx-auto">
            {highlights.map((h) => (
              <div key={h} className="flex items-start gap-2 text-sm text-slate-700">
                <ThumbsUp className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <span>{h}</span>
              </div>
            ))}
          </div>

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3.5 rounded-xl transition-colors"
          >
            Read Our 5-Star Reviews on Google <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
