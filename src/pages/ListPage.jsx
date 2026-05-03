import { useState } from 'react'
import { Search, LayoutGrid, List, ArrowUpDown, ChevronUp, ChevronDown } from 'lucide-react'
import useBusinessStore from '../store/useBusinessStore'
import useBusinessFilter from '../hooks/useBusinessFilter'
import FilterPanel from '../components/list/FilterPanel'
import BusinessCard from '../components/list/BusinessCard'
import BusinessRow from '../components/list/BusinessRow'
import useVirtualList from '../hooks/useVirtualList'

function SortButton({ field, label }) {
  const sort = useBusinessStore((s) => s.sort)
  const setSort = useBusinessStore((s) => s.setSort)
  const active = sort.field === field

  return (
    <button
      onClick={() => setSort(field, active && sort.dir === 'desc' ? 'asc' : 'desc')}
      className={`flex items-center gap-1 text-sm px-3 py-1.5 rounded-lg border transition-colors ${
        active ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400'
      }`}
    >
      {label}
      {active ? (sort.dir === 'desc' ? <ChevronDown size={14} /> : <ChevronUp size={14} />) : <ArrowUpDown size={14} />}
    </button>
  )
}

export default function ListPage() {
  const searchQuery = useBusinessStore((s) => s.searchQuery)
  const setSearchQuery = useBusinessStore((s) => s.setSearchQuery)
  const viewMode = useBusinessStore((s) => s.viewMode)
  const setViewMode = useBusinessStore((s) => s.setViewMode)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const filtered = useBusinessFilter()
  const { containerRef, totalHeight, offsetY, visibleItems } = useVirtualList(filtered, 64)

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-6 flex gap-6">
      {/* Sidebar */}
      {sidebarOpen && <FilterPanel />}

      {/* Main */}
      <div className="flex-1 min-w-0">
        {/* Toolbar */}
        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="text-sm text-gray-500 hover:text-blue-600 border border-gray-200 rounded-lg px-3 py-1.5"
            title="Toggle filters"
          >
            {sidebarOpen ? '← Hide' : '☰ Filters'}
          </button>

          <div className="relative flex-1 min-w-[200px]">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search businesses…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center gap-2">
            <SortButton field="review_rating" label="Rating" />
            <SortButton field="review_count" label="Reviews" />
            <SortButton field="title" label="Name" />
          </div>

          <div className="flex border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 transition-colors ${viewMode === 'table' ? 'bg-blue-600 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
            >
              <List size={16} />
            </button>
          </div>
        </div>

        {/* Count */}
        <p className="text-sm text-gray-500 mb-4">
          Showing <span className="font-semibold text-gray-800">{filtered.length}</span> businesses
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-lg font-medium">No businesses match your filters</p>
            <button
              onClick={() => useBusinessStore.getState().resetFilters()}
              className="mt-4 text-sm text-blue-600 hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((b) => (
              <BusinessCard key={b._uid} business={b} />
            ))}
          </div>
        ) : (
          /* Virtual table */
          filtered.length > 200 ? (
            <div ref={containerRef} className="virtual-outer h-[calc(100vh-220px)] border border-gray-200 rounded-xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 sticky top-0 z-10 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-4 py-3 w-10" />
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Address</th>
                    <th className="px-4 py-3">Rating</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Source</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td style={{ height: offsetY }} /></tr>
                  {visibleItems.map(({ item }) => (
                    <BusinessRow key={item._uid} business={item} />
                  ))}
                  <tr><td style={{ height: Math.max(0, totalHeight - offsetY - visibleItems.length * 64) }} /></tr>
                </tbody>
              </table>
            </div>
          ) : (
            <div className="border border-gray-200 rounded-xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-4 py-3 w-10" />
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Address</th>
                    <th className="px-4 py-3">Rating</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((b) => (
                    <BusinessRow key={b._uid} business={b} />
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}
      </div>
    </div>
  )
}
