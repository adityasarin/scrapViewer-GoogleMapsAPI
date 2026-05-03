import { useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ images, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onPrev, onNext])

  const image = images[index]
  if (!image) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
      onClick={onClose}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onClose() }}
        className="absolute top-4 right-4 text-white/80 hover:text-white p-2"
      >
        <X size={24} />
      </button>

      {images.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); onPrev() }}
            className="absolute left-4 text-white/80 hover:text-white p-2 bg-black/40 rounded-full"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onNext() }}
            className="absolute right-4 text-white/80 hover:text-white p-2 bg-black/40 rounded-full"
          >
            <ChevronRight size={28} />
          </button>
        </>
      )}

      <div onClick={(e) => e.stopPropagation()} className="max-w-4xl max-h-[90vh] flex flex-col items-center">
        <img
          src={image.image}
          alt={image.title}
          className="max-h-[80vh] max-w-full object-contain rounded-lg"
        />
        {image.title && (
          <p className="text-white/70 text-sm mt-3">{image.title}</p>
        )}
        <p className="text-white/40 text-xs mt-1">{index + 1} / {images.length}</p>
      </div>
    </div>
  )
}
