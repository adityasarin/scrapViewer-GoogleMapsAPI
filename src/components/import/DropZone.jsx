import { useState, useRef } from 'react'
import { UploadCloud, FileText, AlertCircle } from 'lucide-react'
import { parseCSVFile } from '../../utils/csvParser'
import useBusinessStore from '../../store/useBusinessStore'

export default function DropZone() {
  const addBusinesses = useBusinessStore((s) => s.addBusinesses)
  const [isDragging, setIsDragging] = useState(false)
  const [status, setStatus] = useState([]) // [{filename, count, error}]
  const [loading, setLoading] = useState(false)
  const inputRef = useRef(null)

  async function processFiles(files) {
    const csvFiles = Array.from(files).filter((f) => f.name.endsWith('.csv'))
    if (csvFiles.length === 0) return

    setLoading(true)
    const results = []

    for (const file of csvFiles) {
      try {
        const businesses = await parseCSVFile(file)
        addBusinesses(businesses, file.name)
        results.push({ filename: file.name, count: businesses.length, error: null })
      } catch (err) {
        results.push({ filename: file.name, count: 0, error: err.message || 'Parse error' })
      }
    }

    setStatus((prev) => [...prev, ...results])
    setLoading(false)
  }

  function onDrop(e) {
    e.preventDefault()
    setIsDragging(false)
    processFiles(e.dataTransfer.files)
  }

  return (
    <div className="w-full">
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`
          border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all
          ${isDragging
            ? 'border-blue-500 bg-blue-50 scale-[1.02]'
            : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/50'
          }
        `}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".csv"
          multiple
          className="hidden"
          onChange={(e) => processFiles(e.target.files)}
        />

        {loading ? (
          <div className="flex flex-col items-center gap-3 text-blue-600">
            <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <p className="font-medium">Parsing CSV files…</p>
          </div>
        ) : (
          <>
            <UploadCloud size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-xl font-semibold text-gray-700 mb-1">Drop CSV files here</p>
            <p className="text-sm text-gray-500">or click to browse — supports multiple files</p>
            <p className="text-xs text-gray-400 mt-3">Accepts Google Maps Scraper output files (.csv)</p>
          </>
        )}
      </div>

      {status.length > 0 && (
        <div className="mt-4 space-y-2">
          {status.map((s, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm ${
                s.error ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'
              }`}
            >
              {s.error ? (
                <AlertCircle size={16} className="shrink-0" />
              ) : (
                <FileText size={16} className="shrink-0" />
              )}
              <span className="font-medium">{s.filename}</span>
              {s.error ? (
                <span className="text-red-500">— {s.error}</span>
              ) : (
                <span className="text-green-600">— {s.count} businesses loaded</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
