import { useNavigate } from 'react-router-dom'
import { Star, MapPin, Globe, Phone, Mail } from 'lucide-react'
import useBusinessStore from '../../store/useBusinessStore'
import { formatRating, formatReviewCount, getSourceColor } from '../../utils/formatters'

function Stars({ rating }) {
  if (rating === null) return null
  const full = Math.floor(rating)
  const half = rating - full >= 0.5
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={12}
          className={i <= full ? 'fill-yellow-400 text-yellow-400' : half && i === full + 1 ? 'fill-yellow-200 text-yellow-400' : 'text-gray-300'}
        />
      ))}
    </div>
  )
}

export default function BusinessCard({ business }) {
  const navigate = useNavigate()
  const sourceFiles = useBusinessStore((s) => s.sourceFiles)
  const color = getSourceColor(sourceFiles, business._sourceFile)

  return (
    <div
      onClick={() => navigate(`/business/${business._uid}`)}
      className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden group"
      style={{ contentVisibility: 'auto', containIntrinsicSize: '300px' }}
    >
      {/* Thumbnail */}
      <div className="relative h-40 bg-gradient-to-br from-blue-100 to-indigo-200 overflow-hidden">
        {business.thumbnail && (
          <img
            src={business.thumbnail}
            alt={business.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => { e.target.style.display = 'none' }}
          />
        )}
        {!business.thumbnail && (
          <div className="absolute inset-0 flex items-center justify-center">
            <MapPin size={40} className="text-blue-300" />
          </div>
        )}
        {/* Source chip */}
        <span
          className="absolute top-2 right-2 text-xs font-medium text-white px-2 py-0.5 rounded-full opacity-90"
          style={{ backgroundColor: color }}
        >
          {business._sourceFile.replace('.csv', '')}
        </span>
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 line-clamp-2 mb-1 group-hover:text-blue-600 transition-colors leading-tight">
          {business.title}
        </h3>
        {business.category && (
          <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full mb-2">
            {business.category}
          </span>
        )}
        {business.address && (
          <p className="text-xs text-gray-500 line-clamp-2 mb-3">{business.address}</p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
          <div className="flex items-center gap-1.5">
            <Stars rating={business.review_rating} />
            <span className="text-sm font-semibold text-gray-800">{formatRating(business.review_rating)}</span>
            <span className="text-xs text-gray-400">({formatReviewCount(business.review_count)})</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            {business.website && <Globe size={13} className="text-blue-400" />}
            {business.phone && <Phone size={13} className="text-green-400" />}
            {business.emails && <Mail size={13} className="text-purple-400" />}
          </div>
        </div>
      </div>
    </div>
  )
}
