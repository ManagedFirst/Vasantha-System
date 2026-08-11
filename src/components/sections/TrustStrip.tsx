import { ShieldCheck } from 'lucide-react'

const certifications = ['ISO 9001:2015', 'IATF 16949:2016', 'NSIC Certified', 'SSI Certified', 'Est. 1995']

export function TrustStrip() {
  return (
    <section className="border-y" style={{ borderColor: 'var(--color-border)', background: 'var(--color-card)' }}>
      <div className="max-w-container mx-auto px-6 lg:px-8 py-4">
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-6">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--color-subtle)' }}>
            Certified Standards
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {certifications.map((cert) => (
              <div key={cert} className="flex items-center gap-2">
                <ShieldCheck size={13} style={{ color: 'var(--color-accent)' }} />
                <span className="text-sm font-medium" style={{ color: 'var(--color-muted)' }}>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
