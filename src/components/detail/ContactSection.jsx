import { Phone, Globe, Mail, User } from 'lucide-react'
import { extractDomain } from '../../utils/formatters'

function SectionCard({ children }) {
  return <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">{children}</div>
}

function SectionTitle({ icon: Icon, title }) {
  return (
    <h2 className="flex items-center gap-2 font-semibold text-gray-900 mb-4 text-base">
      <Icon size={17} className="text-blue-500" /> {title}
    </h2>
  )
}

function Row({ icon: Icon, color, children }) {
  return (
    <div className="flex items-start gap-3 py-2">
      <Icon size={16} className={color + ' shrink-0 mt-0.5'} />
      <div className="text-sm text-gray-700">{children}</div>
    </div>
  )
}

export default function ContactSection({ business }) {
  const hasAny = business.phone || business.website || business.emails || business.owner

  if (!hasAny) return null

  const emailList = business.emails
    ? business.emails.split(',').map((e) => e.trim()).filter(Boolean)
    : []

  return (
    <SectionCard>
      <SectionTitle icon={Phone} title="Contact" />
      <div className="divide-y divide-gray-50">
        {business.phone && (
          <Row icon={Phone} color="text-green-500">
            <a href={`tel:${business.phone}`} className="hover:text-blue-600 font-medium">
              {business.phone}
            </a>
          </Row>
        )}
        {business.website && (
          <Row icon={Globe} color="text-blue-500">
            <a href={business.website} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
              {extractDomain(business.website)}
            </a>
          </Row>
        )}
        {emailList.length > 0 && (
          <Row icon={Mail} color="text-purple-500">
            <div className="flex flex-wrap gap-2">
              {emailList.map((email) => (
                <a key={email} href={`mailto:${email}`} className="hover:text-blue-600">
                  {email}
                </a>
              ))}
            </div>
          </Row>
        )}
        {business.owner && (
          <Row icon={User} color="text-orange-500">
            {business.owner.link ? (
              <a href={business.owner.link} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                {business.owner.name}
              </a>
            ) : (
              <span>{business.owner.name}</span>
            )}
            <span className="text-gray-400 text-xs ml-1">(Owner)</span>
          </Row>
        )}
      </div>
    </SectionCard>
  )
}
