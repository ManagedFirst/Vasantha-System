import type { Metadata } from 'next'
import { MapPin, Phone, Mail } from 'lucide-react'
import { ContactForm } from '@/components/ui/ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Vasantha Advanced Systems for EMS enquiries, quotes, and manufacturing partnerships. Based in Coimbatore, India.',
}

const contactDetails = [
  {
    icon: MapPin,
    label: 'Address',
    value: '159/2, Sivalingapuram, Textool East\nThippe Gounder Street, Ondipudur\nCoimbatore – 641016, Tamil Nadu, India',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 98422 66332',
    href: 'tel:+919842266332',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'vasantha@vasanthasystems.net',
    href: 'mailto:vasantha@vasanthasystems.net',
  },
]

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>
            Contact
          </p>
          <h1
            className="font-heading font-bold text-white max-w-2xl"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Get in Touch
          </h1>
          <p className="text-white/60 mt-5 max-w-xl leading-relaxed">
            For EMS enquiries, manufacturing partnerships, or to request a quote — our team
            responds within one business day.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact details */}
            <div className="space-y-6">
              {contactDetails.map((detail) => {
                const Icon = detail.icon
                return (
                  <div
                    key={detail.label}
                    className="flex gap-4 items-start rounded-xl p-6 border"
                    style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: 'var(--color-primary-light)' }}
                    >
                      <Icon size={18} style={{ color: 'var(--color-primary)' }} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: 'var(--color-subtle)' }}>
                        {detail.label}
                      </p>
                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="text-sm leading-relaxed transition-colors hover:text-primary"
                          style={{ color: 'var(--color-muted)', whiteSpace: 'pre-line' }}
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)', whiteSpace: 'pre-line' }}>
                          {detail.value}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div
                className="rounded-xl p-8 border"
                style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}
              >
                <h2
                  className="font-heading font-bold text-lg mb-6"
                  style={{ color: 'var(--color-text)' }}
                >
                  Send an Enquiry
                </h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
