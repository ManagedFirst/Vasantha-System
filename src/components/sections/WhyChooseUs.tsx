import Image from 'next/image'
import { BadgeCheck, ScanSearch, Users, Timer } from 'lucide-react'

const reasons = [
  { Icon: BadgeCheck, tag: 'Certifications', title: 'ISO 9001:2015 & IATF 16949:2016', body: 'Certified by TUV Nord Cert GmbH — the most demanding quality standards in electronics manufacturing. Zero-defect approach across all assembly lines.', image: '/images/cert-iso.png', imageAlt: 'ISO certification', imageRight: false },
  { Icon: ScanSearch, tag: 'Advanced Testing', title: 'Precision at Every Stage', body: 'Our 160,000+ sq. ft. facility across 3 plants houses high-speed SMT lines, AOI, X-ray inspection, ICT, and ultrasonic cleaning. Every board verified before dispatch.', image: '/images/pcb-engineers.png', imageAlt: 'SMT engineers', imageRight: true },
  { Icon: Users, tag: 'Our Team', title: 'Dedicated Engineering Expertise', body: '100+ trained operators and 25+ engineers with an in-house R&D facility for microcontroller-based product development — from concept to prototype to high-volume production.', image: '/images/pcb-smt-line.png', imageAlt: 'Manufacturing facility', imageRight: false },
  { Icon: Timer, tag: 'Track Record', title: '30 Years of Proven Reliability', body: 'Recipient of multiple customer awards for quality and on-time delivery. Recognised across automotive, aerospace, medical, and defence sectors nationally and internationally.', image: '/images/awards-collage.png', imageAlt: 'Awards', imageRight: true },
]

export function WhyChooseUs() {
  return (
    <section className="section" style={{ background: 'white' }}>
      <div className="container-inner">
        <div className="reveal" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: '#14B8A6' }} />
          <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#14B8A6' }}>Why Vasantha</p>
        </div>
        <h2 className="reveal" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: '#1E293B', marginBottom: '5rem', lineHeight: 1.1 }}>
          One Roof. Total Accountability.
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
          {reasons.map((reason, i) => {
            const Icon = reason.Icon
            return (
              <div key={reason.title} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
                <div className={`reveal reveal-delay-${i % 2 + 1}`} style={{ order: reason.imageRight ? 1 : 2 }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#E8F1FB', borderRadius: '999px', padding: '6px 14px', marginBottom: '24px' }}>
                    <Icon size={13} color="#005BAC" />
                    <span style={{ fontSize: '12px', fontWeight: 600, color: '#005BAC' }}>{reason.tag}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(1.4rem, 2.2vw, 1.875rem)', color: '#1E293B', marginBottom: '16px', lineHeight: 1.2 }}>{reason.title}</h3>
                  <p style={{ color: '#475569', lineHeight: 1.8 }}>{reason.body}</p>
                </div>
                <div className="reveal reveal-delay-2" style={{ order: reason.imageRight ? 2 : 1 }}>
                  <div className="img-zoom-wrap" style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid #E2E8F0', aspectRatio: '4/3', position: 'relative' }}>
                    <Image src={reason.image} alt={reason.imageAlt} fill style={{ objectFit: 'cover' }} />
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
