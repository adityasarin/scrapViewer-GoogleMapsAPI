import { useMemo } from 'react'
import useBusinessStore from '../store/useBusinessStore'

export default function useBusinessFilter() {
  const businesses = useBusinessStore((s) => s.businesses)
  const searchQuery = useBusinessStore((s) => s.searchQuery)
  const filters = useBusinessStore((s) => s.filters)
  const sort = useBusinessStore((s) => s.sort)

  return useMemo(() => {
    const q = searchQuery.toLowerCase()

    let result = businesses.filter((b) => {
      if (!filters.sourcesVisible[b._sourceFile]) return false

      if (q) {
        const haystack = `${b.title} ${b.address} ${b.category}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }

      if (filters.minRating > 0) {
        if (b.review_rating === null || b.review_rating < filters.minRating) return false
      }

      if (filters.hasWebsite && !b.website) return false
      if (filters.hasEmail && (!b.emails || b.emails.trim() === '')) return false
      if (filters.hasPhone && (!b.phone || b.phone.trim() === '')) return false

      if (filters.categories.length > 0 && !filters.categories.includes(b.category)) return false

      return true
    })

    result = [...result].sort((a, b) => {
      const { field, dir } = sort
      const mul = dir === 'asc' ? 1 : -1

      if (field === 'title') {
        return mul * a.title.localeCompare(b.title)
      }

      const aVal = a[field]
      const bVal = b[field]

      if (aVal === null && bVal === null) return 0
      if (aVal === null) return 1
      if (bVal === null) return -1

      return mul * (aVal - bVal)
    })

    return result
  }, [businesses, searchQuery, filters, sort])
}
