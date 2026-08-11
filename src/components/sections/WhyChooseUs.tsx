import Image from 'next/image'
import { BadgeCheck, ScanSearch, Users, Timer } from 'lucide-react'

const reasons = [
  {
    icon: BadgeCheck,
    tag: 'Certifications',
    title: 'ISO 9001:2015 & IATF 16949:2016',
    body: 'Certified by TUV Nord Cert GmbH — the most demanding quality standards in electronics manufacturing. Zero-defect approach across all assembly lines, with 100% final inspection on every product.',
    image: '/images/cert-iso.png',
    imageAlt: 'ISO certification',
    imageRight: false,
  },
  {
    icon: ScanSearch,
    tag: 'Advanced Testing',
    title: 'Precision at Every Stage',
    body: 'Our 160,000+ sq. ft. facility across 3 plants houses high-speed SMT lines, AOI, X-ray inspection, ICT, and ultrasonic cleaning. Every board is verified before it leaves the floor.',
    image: '/images/pcb-engineers.png',
    imageAlt: 'SMT line engineers',
    imageRight: true,
  },
  {
    icon: Users,
    tag: 'Our Team',
    title: 'Dedicated Engineering Expertise',
    body: '100+ trained operators and 25+ engineers with an in-house R&D facility for microcontroller-based product development — from concept to prototype to high-volume production.',
    image: '/images/pcb-smt-line.png',
    imageAlt: 'Manufacturing facility',
    imageRight: false,
  },
  {
    icon: Timer,
    tag: 'Track Record',
    title: '30 Years of Proven Reliability',
    body: 'Recipient of multiple customer awards for quality and on-time delivery. Recognised across automotive, aerospace, medical, and defence sectors nationally and internationally.',
    image: '/images/awards-collage.png',
    imageAlt: 'Awards and certifications',
    imageRight: true,
  },
]

export function WhyChooseUs() {
  return (
    <section className="section" style={{ background: 'var(--color-card)' }}>
      <div className="max-w-container mx-auto px-6 lg:px-8">
        <div className="reveal flex items-center gap-3 mb-4">
          <div className="w-8 h-px" style={{ background: 'var(--color-accent)' }} />
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--color-accent)' }}>Why Vasantha</p>
        </div>
        <h2 className="reveal font-heading font-bold mb-20" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: 'var(--color-text)' }}>
          One Roof. Total Accountability.
        </h2>

        <div className="flex flex-col gap-24">
          {reasons.map((reason, i) => {
            const Icon = reason.icon
            return (
              <div key={reason.title} className={`grid lg:grid-cols-2 gap-12 items-center ${reason.imageRight ? '' : 'lg:[&>*:first-child]:order-2'}`}>
                {/* Text */}
                <div className={`reveal reveal-delay-${i % 2 + 1}`}>
                  <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 mb-6 border" style={{ background: 'var(--color-primary-light)', borderColor: 'var(--color-primary-light)' }}>
                    <Icon size={13} style={{ color: 'var(--color-primary)' }} />
                    <span className="text-xs font-semibold" style={{ color: 'var(--color-primary)' }}>{reason.tag}</span>
                  </div>
                  <h3 className="font-heading font-bold mb-4" style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.875rem)', color: 'var(--color-text)' }}>
                    {reason.title}
                  </h3>
                  <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                    {reason.body}
                  </p>
                </div>
                {/* Image */}
                <div className="reveal reveal-delay-2">
                  <div className="rounded-2xl overflow-hidden border img-zoom-wrap" style={{ borderColor: 'var(--color-border)', aspectRatio: '4/3' }}>
                    <Image src={reason.image} alt={reason.imageAlt} fill className="object-cover" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
