import { Clock } from 'lucide-react'
import { getOpenStatus, getCurrentDayName } from '../../utils/openHours'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

function SectionCard({ children }) {
  return <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">{children}</div>
}

export default function HoursSection({ business }) {
  const { open_hours, timezone } = business
  if (!open_hours || Object.keys(open_hours).length === 0) return null

  const status = getOpenStatus(open_hours, timezone)
  const todayName = getCurrentDayName(timezone)

  return (
    <SectionCard>
      <div className="flex items-center justify-between mb-4">
        <h2 className="flex items-center gap-2 font-semibold text-gray-900 text-base">
          <Clock size={17} className="text-blue-500" /> Hours
        </h2>
        {status.isOpen !== null && (
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              status.isOpen
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {status.label}
          </span>
        )}
      </div>

      <table className="w-full text-sm">
        <tbody>
          {DAYS.map((day) => {
            const hours = open_hours[day]
            const isToday = day === todayName
            return (
              <tr
                key={day}
                className={`${isToday ? 'bg-blue-50 rounded' : ''}`}
              >
                <td className={`py-1.5 pr-4 font-medium w-28 ${isToday ? 'text-blue-700' : 'text-gray-700'}`}>
                  {isToday ? <span className="font-bold">{day}</span> : day}
                </td>
                <td className={`py-1.5 ${isToday ? 'text-blue-700 font-medium' : 'text-gray-600'}`}>
                  {hours && hours.length > 0 ? hours.join(', ') : (
                    <span className="text-gray-400">Closed</span>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </SectionCard>
  )
}
