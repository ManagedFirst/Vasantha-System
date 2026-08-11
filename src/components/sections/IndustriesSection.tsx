import { Car, Plane, HeartPulse, Shield, Zap, Factory, Train, Wifi } from 'lucide-react'

const industries = [
  { name: 'Automotive', icon: Car },
  { name: 'Aerospace', icon: Plane },
  { name: 'Medical', icon: HeartPulse },
  { name: 'Defence', icon: Shield },
  { name: 'Energy', icon: Zap },
  { name: 'Industrial', icon: Factory },
  { name: 'Railways', icon: Train },
  { name: 'IoT & Smart Mobility', icon: Wifi },
]

export function IndustriesSection() {
  return (
    <section className="section" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-container mx-auto px-6 lg:px-8">
        <div className="reveal flex items-center gap-3 mb-4">
          <div className="w-8 h-px" style={{ background: 'var(--color-accent)' }} />
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--color-accent)' }}>Industries We Serve</p>
        </div>
        <h2 className="reveal font-heading font-bold mb-14" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: 'var(--color-text)' }}>
          Built for the Most<br />Demanding Industries
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {industries.map((industry, i) => {
            const Icon = industry.icon
            return (
              <div
                key={industry.name}
                className={`reveal reveal-delay-${Math.min(i + 1, 6)} card-hover group rounded-2xl p-7 border text-center cursor-default`}
                style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}
              >
                <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center transition-colors duration-200 group-hover:bg-primary" style={{ background: 'var(--color-primary-light)' }}>
                  <Icon size={24} className="transition-colors duration-200 group-hover:text-white" style={{ color: 'var(--color-primary)' }} />
                </div>
                <p className="font-heading font-semibold text-sm" style={{ color: 'var(--color-text)' }}>{industry.name}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
