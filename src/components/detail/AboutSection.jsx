import { Check, X, Info } from 'lucide-react'

export default function AboutSection({ business }) {
  const { about } = business
  if (!about || about.length === 0) return null

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <h2 className="flex items-center gap-2 font-semibold text-gray-900 mb-4 text-base">
        <Info size={17} className="text-blue-500" /> About
      </h2>
      <div className="space-y-5">
        {about.map((group) => (
          <div key={group.id}>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">{group.name}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-1.5 gap-x-3">
              {group.options?.map((opt) => (
                <div key={opt.name} className="flex items-center gap-1.5 text-sm">
                  {opt.enabled ? (
                    <Check size={14} className="text-green-500 shrink-0" />
                  ) : (
                    <X size={14} className="text-gray-300 shrink-0" />
                  )}
                  <span className={opt.enabled ? 'text-gray-700' : 'text-gray-400'}>{opt.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
