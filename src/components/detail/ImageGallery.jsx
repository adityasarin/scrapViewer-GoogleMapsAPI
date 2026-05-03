import { useState } from 'react'
import { Images } from 'lucide-react'
import Lightbox from './Lightbox'

export default function ImageGallery({ business }) {
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const images = business.images || []
  // Prepend thumbnail if present and not already in images
  const allImages = business.thumbnail && images.every((img) => img.image !== business.thumbnail)
    ? [{ title: business.title, image: business.thumbnail }, ...images]
    : images

  if (allImages.length === 0) return null

  function openLightbox(i) { setLightboxIdx(i) }
  function closeLightbox() { setLightboxIdx(null) }
  function prevImage() { setLightboxIdx((i) => (i - 1 + allImages.length) % allImages.length) }
  function nextImage() { setLightboxIdx((i) => (i + 1) % allImages.length) }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <h2 className="flex items-center gap-2 font-semibold text-gray-900 mb-4 text-base">
        <Images size={17} className="text-blue-500" /> Photos
        <span className="text-xs font-normal text-gray-400 ml-1">({allImages.length})</span>
      </h2>

      <div className="columns-2 sm:columns-3 gap-2 space-y-2">
        {allImages.map((img, i) => (
          <div
            key={i}
            className="break-inside-avoid cursor-pointer rounded-lg overflow-hidden hover:opacity-90 transition-opacity"
            onClick={() => openLightbox(i)}
          >
            <img
              src={img.image}
              alt={img.title || ''}
              loading="lazy"
              className="w-full object-cover rounded-lg"
              onError={(e) => { e.target.parentElement.style.display = 'none' }}
            />
          </div>
        ))}
      </div>

      {lightboxIdx !== null && (
        <Lightbox
          images={allImages}
          index={lightboxIdx}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </div>
  )
}
