import { ExternalLink, ShoppingBag } from 'lucide-react'

export default function OnlineServicesSection({ business }) {
  const { order_online, reservations, menu } = business
  const hasOrder = order_online && order_online.length > 0
  const hasReservations = reservations && reservations.length > 0
  const hasMenu = menu && menu.link

  if (!hasOrder && !hasReservations && !hasMenu) return null

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <h2 className="flex items-center gap-2 font-semibold text-gray-900 mb-4 text-base">
        <ShoppingBag size={17} className="text-blue-500" /> Online Services
      </h2>
      <div className="space-y-4">
        {hasOrder && (
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Order Online</h3>
            <div className="flex flex-wrap gap-2">
              {order_online.map((s, i) => (
                <a
                  key={i}
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm border border-gray-200 rounded-lg px-3 py-1.5 hover:border-blue-400 hover:text-blue-600 transition-colors"
                >
                  <ExternalLink size={13} /> {s.source}
                </a>
              ))}
            </div>
          </div>
        )}
        {hasReservations && (
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Reservations</h3>
            <div className="flex flex-wrap gap-2">
              {reservations.map((s, i) => (
                <a
                  key={i}
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm border border-gray-200 rounded-lg px-3 py-1.5 hover:border-blue-400 hover:text-blue-600 transition-colors"
                >
                  <ExternalLink size={13} /> {s.source}
                </a>
              ))}
            </div>
          </div>
        )}
        {hasMenu && (
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Menu</h3>
            <a
              href={menu.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm border border-gray-200 rounded-lg px-3 py-1.5 hover:border-blue-400 hover:text-blue-600 transition-colors w-fit"
            >
              <ExternalLink size={13} /> View Menu on {menu.source}
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
