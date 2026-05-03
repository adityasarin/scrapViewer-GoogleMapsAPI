function parseTimeToMinutes(str) {
  const match = str.trim().match(/^(\d+)(?::(\d+))?\s*(am|pm)$/i)
  if (!match) return -1
  let h = parseInt(match[1], 10)
  const mins = parseInt(match[2] || '0', 10)
  const period = match[3].toLowerCase()
  if (period === 'pm' && h !== 12) h += 12
  if (period === 'am' && h === 12) h = 0
  return h * 60 + mins
}

export function getOpenStatus(open_hours, timezone) {
  if (!timezone || !open_hours || Object.keys(open_hours).length === 0) {
    return { isOpen: null, label: 'Hours unknown', color: 'gray' }
  }

  const now = new Date()

  let dayName
  try {
    dayName = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'long',
    }).format(now)
  } catch {
    return { isOpen: null, label: 'Hours unknown', color: 'gray' }
  }

  const todayHours = open_hours[dayName]
  if (!todayHours || todayHours.length === 0) {
    return { isOpen: false, label: 'Closed today', color: 'red' }
  }

  const hoursStr = todayHours[0]
  if (hoursStr === 'Open 24 hours') return { isOpen: true, label: 'Open 24 hours', color: 'green' }
  if (hoursStr === 'Closed') return { isOpen: false, label: 'Closed', color: 'red' }

  let currentMinutes
  try {
    const timeStr = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now)
    const parts = timeStr.split(':')
    currentMinutes = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10)
  } catch {
    return { isOpen: null, label: 'Hours unknown', color: 'gray' }
  }

  // May have multiple ranges: "10 am–2 pm, 5 pm–10 pm"
  const ranges = hoursStr.split(', ')
  for (const range of ranges) {
    const parts = range.split('–') // en-dash U+2013
    if (parts.length !== 2) continue
    const openMins = parseTimeToMinutes(parts[0])
    const closeMins = parseTimeToMinutes(parts[1])
    if (openMins < 0 || closeMins < 0) continue
    if (currentMinutes >= openMins && currentMinutes < closeMins) {
      return { isOpen: true, label: `Open · Closes ${parts[1].trim()}`, color: 'green' }
    }
  }
  return { isOpen: false, label: 'Closed now', color: 'red' }
}

export function getCurrentDayName(timezone) {
  if (!timezone) return null
  try {
    return new Intl.DateTimeFormat('en-US', { timeZone: timezone, weekday: 'long' }).format(new Date())
  } catch {
    return null
  }
}
