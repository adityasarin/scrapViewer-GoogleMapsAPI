export function getBusynessColor(value) {
  if (!value || value === 0) return '#e5e7eb'
  if (value <= 20) return '#4ade80'
  if (value <= 40) return '#a3e635'
  if (value <= 60) return '#facc15'
  if (value <= 80) return '#fb923c'
  return '#f87171'
}

export function getBusynessLabel(value) {
  if (!value || value === 0) return 'No data'
  if (value <= 20) return 'Not busy'
  if (value <= 40) return 'A little busy'
  if (value <= 60) return 'Busy'
  if (value <= 80) return 'Very busy'
  return 'Extremely busy'
}
