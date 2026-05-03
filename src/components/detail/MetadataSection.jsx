import { Copy, Database } from 'lucide-react'

function copyToClipboard(text) {
  navigator.clipboard?.writeText(text).catch(() => {})
}

export default function MetadataSection({ business }) {
  const fields = [
    { key: 'input_id', label: 'Input ID' },
    { key: 'place_id', label: 'Place ID' },
    { key: 'data_id', label: 'Data ID' },
    { key: 'cid', label: 'CID' },
    { key: 'plus_code', label: 'Plus Code' },
    { key: 'timezone', label: 'Timezone' },
    { key: '_sourceFile', label: 'Source File' },
  ].filter(({ key }) => business[key])

  return (
    <details className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <summary className="flex items-center gap-2 font-semibold text-gray-900 text-base p-5 cursor-pointer hover:bg-gray-50 transition-colors select-none">
        <Database size={17} className="text-blue-500" /> Raw Metadata
        <span className="text-xs font-normal text-gray-400 ml-1">(click to expand)</span>
      </summary>
      <div className="px-5 pb-5">
        <table className="w-full text-sm">
          <tbody>
            {fields.map(({ key, label }) => (
              <tr key={key} className="border-t border-gray-50">
                <td className="py-2 pr-4 font-mono text-xs text-gray-500 w-32">{label}</td>
                <td className="py-2 text-gray-800 font-mono text-xs break-all">
                  <span className="flex items-start gap-2">
                    <span className="flex-1">{business[key]}</span>
                    <button
                      onClick={() => copyToClipboard(business[key])}
                      className="shrink-0 text-gray-400 hover:text-blue-600 transition-colors mt-0.5"
                      title="Copy"
                    >
                      <Copy size={12} />
                    </button>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  )
}
