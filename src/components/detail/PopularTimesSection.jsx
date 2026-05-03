import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp } from 'lucide-react'
import { getBusynessColor, getBusynessLabel } from '../../utils/popularColors'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

function formatHour(h) {
  const num = parseInt(h, 10)
  if (num === 0 || num === 24) return '12 AM'
  if (num === 12) return '12 PM'
  return num < 12 ? `${num} AM` : `${num - 12} PM`
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const { hour, value } = payload[0].payload
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg px-3 py-2 text-sm">
      <p className="font-medium">{formatHour(hour)}</p>
      <p className="text-gray-500">{getBusynessLabel(value)}</p>
      {value > 0 && <p className="text-xs text-gray-400">{value}% busy</p>}
    </div>
  )
}

export default function PopularTimesSection({ business }) {
  const { popular_times } = business
  if (!popular_times || Object.keys(popular_times).length === 0) return null

  const availableDays = DAYS.filter((d) => popular_times[d])
  if (availableDays.length === 0) return null

  const [activeDay, setActiveDay] = useState(availableDays[0])

  const chartData = Object.entries(popular_times[activeDay] || {})
    .sort((a, b) => parseInt(a[0], 10) - parseInt(b[0], 10))
    .map(([hour, value]) => ({ hour, value: value || 0 }))

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <h2 className="flex items-center gap-2 font-semibold text-gray-900 mb-4 text-base">
        <TrendingUp size={17} className="text-blue-500" /> Popular Times
      </h2>

      {/* Day tabs */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {availableDays.map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
              activeDay === day
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {day.slice(0, 3)}
          </button>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <XAxis
            dataKey="hour"
            tickFormatter={formatHour}
            tick={{ fontSize: 10, fill: '#9ca3af' }}
            tickLine={false}
            axisLine={false}
            interval={2}
          />
          <YAxis hide domain={[0, 100]} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
          <Bar dataKey="value" radius={[3, 3, 0, 0]}>
            {chartData.map((entry, i) => (
              <Cell key={i} fill={getBusynessColor(entry.value)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-3 flex-wrap">
        {[
          { color: '#4ade80', label: 'Not busy' },
          { color: '#facc15', label: 'Busy' },
          { color: '#f87171', label: 'Extremely busy' },
        ].map(({ color, label }) => (
          <span key={label} className="flex items-center gap-1.5 text-xs text-gray-500">
            <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
