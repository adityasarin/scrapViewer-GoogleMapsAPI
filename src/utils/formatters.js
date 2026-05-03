export function formatRating(rating) {
  if (rating === null || rating === undefined) return '—'
  return rating.toFixed(1)
}

export function formatReviewCount(count) {
  if (count === null || count === undefined) return '0'
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`
  return count.toString()
}

export function extractDomain(url) {
  if (!url) return ''
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export function truncate(str, maxLen = 80) {
  if (!str) return ''
  return str.length > maxLen ? str.slice(0, maxLen) + '…' : str
}

export const SOURCE_COLORS = [
  '#3b82f6', '#8b5cf6', '#ec4899', '#f97316',
  '#14b8a6', '#84cc16', '#ef4444', '#06b6d4',
]

export function getSourceColor(sourceFiles, filename) {
  const idx = sourceFiles.indexOf(filename)
  return SOURCE_COLORS[idx >= 0 ? idx % SOURCE_COLORS.length : 0]
}
