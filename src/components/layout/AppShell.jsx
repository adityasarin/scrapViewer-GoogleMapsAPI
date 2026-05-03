import { Link, useNavigate } from 'react-router-dom'
import { UploadCloud, List, X } from 'lucide-react'
import useBusinessStore from '../../store/useBusinessStore'
import { getSourceColor } from '../../utils/formatters'

export default function AppShell({ children }) {
  const businesses = useBusinessStore((s) => s.businesses)
  const sourceFiles = useBusinessStore((s) => s.sourceFiles)
  const removeSource = useBusinessStore((s) => s.removeSource)
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-4 h-14 flex items-center gap-4">
          <Link to={businesses.length > 0 ? '/list' : '/'} className="flex items-center gap-2 font-bold text-blue-600 text-lg shrink-0">
            <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="32" height="32" rx="6" fill="#3b82f6"/>
              <path d="M7 9h18M7 15h14M7 21h10" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              <circle cx="24" cy="22" r="4" fill="white" opacity="0.9"/>
              <path d="M27 25l2 2" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            scrapViewer
          </Link>

          <div className="flex-1 flex items-center gap-2 overflow-x-auto">
            {sourceFiles.map((file) => (
              <span
                key={file}
                className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full text-white shrink-0"
                style={{ backgroundColor: getSourceColor(sourceFiles, file) }}
              >
                {file.replace('.csv', '')}
                <button
                  onClick={() => removeSource(file)}
                  className="ml-1 hover:opacity-70 transition-opacity"
                  title="Remove this source"
                >
                  <X size={10} />
                </button>
              </span>
            ))}
          </div>

          <nav className="flex items-center gap-2 shrink-0">
            {businesses.length > 0 && (
              <Link
                to="/list"
                className="flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600 transition-colors px-2 py-1 rounded"
              >
                <List size={16} />
                <span className="hidden sm:inline">Businesses</span>
                <span className="bg-blue-100 text-blue-700 text-xs px-1.5 rounded-full">{businesses.length}</span>
              </Link>
            )}
            <Link
              to="/"
              onClick={() => {
                // If already on import, don't redirect away
              }}
              className="flex items-center gap-1 text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition-colors"
            >
              <UploadCloud size={16} />
              <span className="hidden sm:inline">Import</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}
