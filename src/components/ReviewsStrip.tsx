import { APPS } from '../data/apps';

interface ReviewItem {
  id: string;
  author: string;
  appSlug: string;
  rating: number;
  quote: string;
  tag: string;
}

const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Aarav Mehta',
    appSlug: 'arrow-maze',
    rating: 5,
    quote:
      'Super clean puzzle design. The animal-shaped arrow grids are genuinely clever without any annoying clutter.',
    tag: 'Google Play Review',
  },
  {
    id: 'rev-2',
    author: 'Sneha',
    appSlug: 'surya-panchang',
    rating: 5,
    quote:
      'Accurate daily Tithi and Muhurat timings in one place. The sunrise-synced clock and compass are super helpful.',
    tag: 'Google Play Review',
  },
  {
    id: 'rev-3',
    author: 'Rohan_98',
    appSlug: 'trade-coach',
    rating: 5,
    quote:
      'Best risk-free way to practice chart patterns and backtest ideas before putting real money in the market.',
    tag: 'Google Play Review',
  },
  {
    id: 'rev-4',
    author: 'Priya Sharma',
    appSlug: 'water-sort-puzzle',
    rating: 5,
    quote:
      'The 3D glass tubes and pour animations feel so smooth and relaxing. Great way to unwind after work.',
    tag: 'Google Play Review',
  },
];

export function ReviewsStrip() {
  return (
    <section
      aria-label="Player and user reviews"
      className="relative z-[2] px-5 sm:px-8 md:px-10 py-16 sm:py-20 bg-gradient-to-b from-[#f7f8fc] to-white border-t border-slate-200/70"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[12px] uppercase tracking-[0.2em] text-indigo-600 font-semibold mb-2">
              Loved by Players &amp; Users
            </p>
            <h2
              className="text-[26px] sm:text-[34px] leading-tight tracking-tight text-slate-900 font-medium"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              5-star feedback from Google Play.
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-3.5 py-1.5 text-[13px] font-medium text-amber-900 self-start sm:self-auto">
            <span className="text-amber-500 tracking-tight" aria-hidden="true">
              ★★★★★
            </span>
            <span>Verified Store Feedback</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {REVIEWS.map((rev) => {
            const app = APPS.find((a) => a.slug === rev.appSlug);
            return (
              <article
                key={rev.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-amber-500 text-[14px] tracking-tight" aria-label={`${rev.rating} out of 5 stars`}>
                      {'★'.repeat(rev.rating)}
                    </span>
                    <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-full px-2 py-0.5">
                      {rev.tag}
                    </span>
                  </div>
                  <p className="text-[14px] text-slate-600 leading-relaxed mb-4">
                    “{rev.quote}”
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-[12.5px]">
                  <span className="font-semibold text-slate-900">{rev.author}</span>
                  <span className="text-indigo-700 font-medium truncate">
                    {app?.shortName ?? rev.appSlug}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
