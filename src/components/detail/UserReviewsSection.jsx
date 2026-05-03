import { useState } from 'react'
import { Star, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react'

const PAGE_SIZE = 5

function ReviewCard({ review }) {
  const [expanded, setExpanded] = useState(false)
  const initials = review.Name
    ? review.Name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
    : '?'

  return (
    <div className="py-4 border-b border-gray-50 last:border-0">
      <div className="flex items-start gap-3">
        {review.ProfilePicture ? (
          <img
            src={review.ProfilePicture}
            alt={review.Name}
            className="w-9 h-9 rounded-full object-cover shrink-0"
            onError={(e) => { e.target.style.display = 'none' }}
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {initials}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-sm text-gray-900">{review.Name || 'Anonymous'}</span>
            {review.ReviewerNumberOfReviews > 0 && (
              <span className="text-xs text-gray-400">· {review.ReviewerNumberOfReviews} reviews</span>
            )}
            <span className="text-xs text-gray-400 ml-auto">{review.Time}</span>
          </div>
          {review.Rating > 0 && (
            <div className="flex items-center gap-0.5 mt-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  size={11}
                  className={i <= review.Rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                />
              ))}
            </div>
          )}
          {review.Description && (
            <p className={`text-sm text-gray-700 mt-2 ${expanded ? '' : 'line-clamp-3'}`}>
              {review.Description}
            </p>
          )}
          {review.Description && review.Description.length > 180 && (
            <button
              onClick={() => setExpanded((v) => !v)}
              className="text-xs text-blue-600 hover:underline mt-1"
            >
              {expanded ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function UserReviewsSection({ business }) {
  const { user_reviews } = business
  if (!user_reviews || user_reviews.length === 0) return null

  const [page, setPage] = useState(0)
  const totalPages = Math.ceil(user_reviews.length / PAGE_SIZE)
  const pageReviews = user_reviews.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <h2 className="flex items-center gap-2 font-semibold text-gray-900 mb-2 text-base">
        <MessageSquare size={17} className="text-blue-500" /> Customer Reviews
        <span className="text-xs font-normal text-gray-400 ml-1">({user_reviews.length})</span>
      </h2>

      <div>
        {pageReviews.map((review, i) => (
          <ReviewCard key={i} review={review} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
          <button
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
            className="flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600 disabled:text-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={16} /> Previous
          </button>
          <span className="text-sm text-gray-500">
            Page {page + 1} of {totalPages}
          </span>
          <button
            disabled={page === totalPages - 1}
            onClick={() => setPage((p) => p + 1)}
            className="flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600 disabled:text-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Next <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  )
}
