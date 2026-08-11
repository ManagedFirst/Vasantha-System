import { CheckCircle } from 'lucide-react'

const capabilities = [
  'SMT Assembly', 'THT Assembly', 'AOI Inspection', 'X-Ray Inspection',
  'In-Circuit Testing', 'Ultrasonic Cleaning', 'Microcontroller Assembly',
  'R&D Prototyping', 'Box Build Integration', 'Coil Winding',
  'Wiring Harness', '100% QC Inspection',
]

export function CapabilitiesSection() {
  return (
    <section className="section" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="reveal flex items-center gap-3 mb-4">
              <div className="w-8 h-px" style={{ background: 'var(--color-accent)' }} />
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--color-accent)' }}>Capabilities</p>
            </div>
            <h2 className="reveal font-heading font-bold mb-5" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: 'var(--color-text)' }}>
              Precision at Every Stage
            </h2>
            <p className="reveal reveal-delay-1 leading-relaxed mb-8" style={{ color: 'var(--color-muted)' }}>
              Our 160,000+ sq. ft. facility across 3 plants houses a full suite of manufacturing and testing capabilities — from SMT assembly to 100% final inspection.
            </p>
            <div className="reveal reveal-delay-2 rounded-2xl p-6 border-l-4" style={{ background: 'var(--color-primary-light)', borderColor: 'var(--color-primary)' }}>
              <p className="font-heading font-semibold text-sm mb-1" style={{ color: 'var(--color-primary)' }}>Zero-Defect Commitment</p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-primary-dark)' }}>
                100% inspection across all assembly lines. Certified under ISO 9001:2015 and IATF 16949:2016 by TUV Nord.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {capabilities.map((cap, i) => (
              <div key={cap} className={`reveal reveal-delay-${Math.min(i % 3 + 1, 6)} flex items-center gap-3 rounded-xl px-4 py-3.5 border card-hover`}
                style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                <CheckCircle size={14} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                <span className="text-sm font-medium" style={{ color: 'var(--color-text)' }}>{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
