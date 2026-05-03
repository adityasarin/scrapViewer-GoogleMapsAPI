import { Star } from 'lucide-react'
import { formatRating, formatReviewCount } from '../../utils/formatters'

const BAR_COLORS = {
  5: 'bg-yellow-400',
  4: 'bg-yellow-300',
  3: 'bg-gray-300',
  2: 'bg-orange-300',
  1: 'bg-red-400',
}

export default function ReviewSummarySection({ business }) {
  const { reviews_per_rating, review_rating, review_count } = business

  const hasDistribution = reviews_per_rating && Object.keys(reviews_per_rating).length > 0
  if (review_rating === null && !hasDistribution) return null

  const total = hasDistribution
    ? Object.values(reviews_per_rating).reduce((s, v) => s + (v || 0), 0)
    : review_count || 1

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <h2 className="flex items-center gap-2 font-semibold text-gray-900 mb-5 text-base">
        <Star size={17} className="text-yellow-400 fill-yellow-400" /> Reviews
      </h2>

      <div className="flex gap-6 items-start">
        {/* Big rating */}
        <div className="text-center shrink-0">
          <div className="text-5xl font-bold text-gray-900 leading-none">{formatRating(review_rating)}</div>
          <div className="flex justify-center gap-0.5 mt-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                size={14}
                className={
                  i <= Math.floor(review_rating || 0)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }
              />
            ))}
          </div>
          {review_count !== null && (
            <p className="text-xs text-gray-500 mt-1">{formatReviewCount(review_count)} reviews</p>
          )}
        </div>

        {/* Distribution bars */}
        {hasDistribution && (
          <div className="flex-1 space-y-1.5">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = reviews_per_rating[String(star)] || 0
              const pct = total > 0 ? Math.round((count / total) * 100) : 0
              return (
                <div key={star} className="flex items-center gap-2 text-sm">
                  <span className="w-4 text-gray-600 text-xs text-right">{star}</span>
                  <Star size={11} className="fill-yellow-400 text-yellow-400 shrink-0" />
                  <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${BAR_COLORS[star]} transition-all`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-400 w-8 text-right">{count}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
