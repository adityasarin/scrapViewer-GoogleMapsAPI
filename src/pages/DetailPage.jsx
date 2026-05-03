import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, UploadCloud } from 'lucide-react'
import useBusinessStore from '../store/useBusinessStore'

import HeroSection from '../components/detail/HeroSection'
import LocationSection from '../components/detail/LocationSection'
import ContactSection from '../components/detail/ContactSection'
import HoursSection from '../components/detail/HoursSection'
import PopularTimesSection from '../components/detail/PopularTimesSection'
import ReviewSummarySection from '../components/detail/ReviewSummarySection'
import ImageGallery from '../components/detail/ImageGallery'
import AboutSection from '../components/detail/AboutSection'
import OnlineServicesSection from '../components/detail/OnlineServicesSection'
import UserReviewsSection from '../components/detail/UserReviewsSection'
import MetadataSection from '../components/detail/MetadataSection'

export default function DetailPage() {
  const { uid } = useParams()
  const navigate = useNavigate()
  const businesses = useBusinessStore((s) => s.businesses)
  const business = businesses.find((b) => b._uid === uid)

  if (businesses.length === 0) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center gap-4 text-gray-500">
        <p className="text-lg">No data loaded.</p>
        <Link
          to="/"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
        >
          <UploadCloud size={16} /> Import CSV files
        </Link>
      </div>
    )
  }

  if (!business) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center gap-4 text-gray-500">
        <p className="text-lg">Business not found.</p>
        <button
          onClick={() => navigate('/list')}
          className="text-blue-600 hover:underline text-sm"
        >
          ← Back to list
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 transition-colors mb-5"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <HeroSection business={business} />

      {/* Two-column layout for some sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <ContactSection business={business} />
        <HoursSection business={business} />
      </div>

      <div className="space-y-5">
        <LocationSection business={business} />
        <PopularTimesSection business={business} />
        <ReviewSummarySection business={business} />
        <ImageGallery business={business} />
        <AboutSection business={business} />
        <OnlineServicesSection business={business} />
        <UserReviewsSection business={business} />
        <MetadataSection business={business} />
      </div>
    </div>
  )
}
