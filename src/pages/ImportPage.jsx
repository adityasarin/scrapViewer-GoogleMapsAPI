import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DropZone from '../components/import/DropZone'
import useBusinessStore from '../store/useBusinessStore'

export default function ImportPage() {
  const businesses = useBusinessStore((s) => s.businesses)
  const navigate = useNavigate()

  useEffect(() => {
    if (businesses.length > 0) {
      navigate('/list')
    }
  }, [businesses.length, navigate])

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            scrap<span className="text-blue-600">Viewer</span>
          </h1>
          <p className="text-lg text-gray-600">
            Visualize Google Maps Scraper output with rich, interactive business profiles
          </p>
        </div>

        <DropZone />

        <div className="mt-10 grid grid-cols-3 gap-4 text-center">
          {[
            { icon: '📍', label: 'Maps & Location', desc: 'Interactive pin for every business' },
            { icon: '📊', label: 'Charts & Stats', desc: 'Ratings, popular times, review breakdown' },
            { icon: '🔍', label: 'Search & Filter', desc: 'Find leads by category, rating & contact' },
          ].map((f) => (
            <div key={f.label} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
              <div className="text-3xl mb-2">{f.icon}</div>
              <div className="font-semibold text-sm text-gray-800">{f.label}</div>
              <div className="text-xs text-gray-500 mt-1">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
