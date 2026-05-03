import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { MapPin, Copy, Clock } from 'lucide-react'
import L from 'leaflet'

// Fix Vite + Leaflet default marker icon
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({ iconUrl: markerIcon, iconRetinaUrl: markerIcon2x, shadowUrl: markerShadow })

function SectionCard({ children }) {
  return <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">{children}</div>
}

function SectionTitle({ icon: Icon, title }) {
  return (
    <h2 className="flex items-center gap-2 font-semibold text-gray-900 mb-4 text-base">
      <Icon size={17} className="text-blue-500" /> {title}
    </h2>
  )
}

function copyToClipboard(text) {
  navigator.clipboard?.writeText(text).catch(() => {})
}

export default function LocationSection({ business }) {
  if (business.latitude === null || business.longitude === null) return null

  const pos = [business.latitude, business.longitude]
  const addr = business.complete_address

  const formattedAddress = addr
    ? [addr.street, addr.borough, addr.city, addr.state, addr.postal_code, addr.country]
        .filter(Boolean)
        .join(', ')
    : business.address

  const mapsUrl = `https://www.google.com/maps?q=${business.latitude},${business.longitude}`

  return (
    <SectionCard>
      <SectionTitle icon={MapPin} title="Location" />
      <div className="rounded-xl overflow-hidden mb-4 h-64 z-0">
        <MapContainer center={pos} zoom={15} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
          <Marker position={pos}>
            <Popup>{business.title}</Popup>
          </Marker>
        </MapContainer>
      </div>

      {formattedAddress && (
        <p className="text-sm text-gray-700 mb-3">{formattedAddress}</p>
      )}

      <div className="flex items-center gap-3 flex-wrap text-sm">
        {business.plus_code && (
          <button
            onClick={() => copyToClipboard(business.plus_code)}
            className="flex items-center gap-1.5 text-gray-500 hover:text-blue-600 transition-colors"
            title="Copy plus code"
          >
            <Copy size={13} /> {business.plus_code}
          </button>
        )}
        {business.timezone && (
          <span className="flex items-center gap-1.5 text-gray-500">
            <Clock size={13} /> {business.timezone}
          </span>
        )}
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto text-blue-600 hover:underline text-sm"
        >
          Open in Google Maps →
        </a>
      </div>
    </SectionCard>
  )
}
