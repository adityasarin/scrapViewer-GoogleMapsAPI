import { ExternalLink, Phone, Globe, Star } from 'lucide-react'

function StarRating({ rating }) {
  if (rating === null) return null
  const full = Math.floor(rating)
  const half = rating - full >= 0.5
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={18}
          className={
            i <= full
              ? 'fill-yellow-400 text-yellow-400'
              : half && i === full + 1
              ? 'fill-yellow-200 text-yellow-400'
              : 'text-white/50'
          }
        />
      ))}
    </div>
  )
}

export default function HeroSection({ business }) {
  return (
    <div
      className="relative h-64 sm:h-80 rounded-2xl overflow-hidden mb-6 flex flex-col justify-end"
      style={{
        backgroundImage: business.thumbnail
          ? `url(${business.thumbnail})`
          : 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      <div className="relative p-6 text-white">
        {business.category && (
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full mb-3">
            {business.category}
          </span>
        )}
        <h1 className="text-2xl sm:text-3xl font-bold leading-tight mb-2">{business.title}</h1>

        <div className="flex items-center gap-3 flex-wrap">
          {business.review_rating !== null && (
            <div className="flex items-center gap-2">
              <StarRating rating={business.review_rating} />
              <span className="text-white font-semibold">{business.review_rating.toFixed(1)}</span>
              {business.review_count !== null && (
                <span className="text-white/70 text-sm">({business.review_count.toLocaleString()} reviews)</span>
              )}
            </div>
          )}
          {business.price_range && (
            <span className="text-white/80 text-sm">{business.price_range}</span>
          )}
        </div>

        {/* Quick actions */}
        <div className="flex items-center gap-2 mt-4 flex-wrap">
          {business.link && (
            <a
              href={business.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-sm px-3 py-1.5 rounded-lg transition-colors"
            >
              <ExternalLink size={14} /> Google Maps
            </a>
          )}
          {business.website && (
            <a
              href={business.website}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-sm px-3 py-1.5 rounded-lg transition-colors"
            >
              <Globe size={14} /> Website
            </a>
          )}
          {business.phone && (
            <a
              href={`tel:${business.phone}`}
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-sm px-3 py-1.5 rounded-lg transition-colors"
            >
              <Phone size={14} /> {business.phone}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
