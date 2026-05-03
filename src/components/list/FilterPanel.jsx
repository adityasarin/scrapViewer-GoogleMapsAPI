import { useMemo } from 'react'
import { RotateCcw } from 'lucide-react'
import useBusinessStore from '../../store/useBusinessStore'
import { getSourceColor } from '../../utils/formatters'

export default function FilterPanel() {
  const businesses = useBusinessStore((s) => s.businesses)
  const sourceFiles = useBusinessStore((s) => s.sourceFiles)
  const filters = useBusinessStore((s) => s.filters)
  const setFilter = useBusinessStore((s) => s.setFilter)
  const toggleSourceVisible = useBusinessStore((s) => s.toggleSourceVisible)
  const resetFilters = useBusinessStore((s) => s.resetFilters)

  const allCategories = useMemo(() => {
    const set = new Set(businesses.map((b) => b.category).filter(Boolean))
    return [...set].sort()
  }, [businesses])

  function toggleCategory(cat) {
    const curr = filters.categories
    if (curr.includes(cat)) {
      setFilter('categories', curr.filter((c) => c !== cat))
    } else {
      setFilter('categories', [...curr, cat])
    }
  }

  return (
    <aside className="w-60 shrink-0 space-y-6 pr-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Filters</h3>
        <button
          onClick={resetFilters}
          className="text-xs text-gray-500 hover:text-blue-600 flex items-center gap-1"
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {/* Min rating */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Min Rating: <span className="text-blue-600">{filters.minRating > 0 ? filters.minRating.toFixed(1) : 'Any'}</span>
        </label>
        <input
          type="range"
          min={0}
          max={5}
          step={0.5}
          value={filters.minRating}
          onChange={(e) => setFilter('minRating', parseFloat(e.target.value))}
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>Any</span><span>5.0</span>
        </div>
      </div>

      {/* Contact toggles */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Contact Info</h4>
        <div className="space-y-2">
          {[
            { key: 'hasWebsite', label: 'Has Website' },
            { key: 'hasEmail', label: 'Has Email' },
            { key: 'hasPhone', label: 'Has Phone' },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={filters[key]}
                onChange={(e) => setFilter(key, e.target.checked)}
                className="rounded accent-blue-600"
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      {/* Categories */}
      {allCategories.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Category</h4>
          <div className="max-h-52 overflow-y-auto space-y-1.5 pr-1">
            {allCategories.map((cat) => (
              <label key={cat} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(cat)}
                  onChange={() => toggleCategory(cat)}
                  className="rounded accent-blue-600"
                />
                <span className="truncate">{cat}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Sources */}
      {sourceFiles.length > 1 && (
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Source Files</h4>
          <div className="space-y-2">
            {sourceFiles.map((file) => (
              <label key={file} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.sourcesVisible[file] ?? true}
                  onChange={() => toggleSourceVisible(file)}
                  className="rounded accent-blue-600"
                />
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: getSourceColor(sourceFiles, file) }}
                />
                <span className="truncate text-xs">{file.replace('.csv', '')}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </aside>
  )
}
