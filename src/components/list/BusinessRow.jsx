import { useNavigate } from 'react-router-dom'
import { Star, Globe, Phone, Mail, MapPin } from 'lucide-react'
import useBusinessStore from '../../store/useBusinessStore'
import { formatRating, formatReviewCount, getSourceColor } from '../../utils/formatters'

export default function BusinessRow({ business }) {
  const navigate = useNavigate()
  const sourceFiles = useBusinessStore((s) => s.sourceFiles)
  const color = getSourceColor(sourceFiles, business._sourceFile)

  return (
    <tr
      onClick={() => navigate(`/business/${business._uid}`)}
      className="hover:bg-blue-50 cursor-pointer transition-colors border-b border-gray-100"
    >
      <td className="px-4 py-3 w-10">
        {business.thumbnail ? (
          <img
            src={business.thumbnail}
            alt=""
            className="w-9 h-9 rounded object-cover"
            onError={(e) => { e.target.style.display = 'none' }}
          />
        ) : (
          <div className="w-9 h-9 rounded bg-gray-100 flex items-center justify-center">
            <MapPin size={14} className="text-gray-400" />
          </div>
        )}
      </td>
      <td className="px-4 py-3 font-medium text-gray-900 max-w-[200px] truncate hover:text-blue-600">
        {business.title}
      </td>
      <td className="px-4 py-3 text-sm text-gray-500 max-w-[140px] truncate">
        {business.category}
      </td>
      <td className="px-4 py-3 text-sm text-gray-500 max-w-[220px] truncate">
        {business.address}
      </td>
      <td className="px-4 py-3 whitespace-nowrap">
        <div className="flex items-center gap-1">
          <Star size={12} className="fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-semibold">{formatRating(business.review_rating)}</span>
          <span className="text-xs text-gray-400">({formatReviewCount(business.review_count)})</span>
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          {business.website && <Globe size={14} className="text-blue-400" />}
          {business.phone && <Phone size={14} className="text-green-400" />}
          {business.emails && <Mail size={14} className="text-purple-400" />}
        </div>
      </td>
      <td className="px-4 py-3">
        <span
          className="text-xs font-medium text-white px-2 py-0.5 rounded-full"
          style={{ backgroundColor: color }}
        >
          {business._sourceFile.replace('.csv', '')}
        </span>
      </td>
    </tr>
  )
}
