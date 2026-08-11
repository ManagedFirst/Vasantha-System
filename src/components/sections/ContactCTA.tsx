import Link from 'next/link'
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react'

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden" style={{ background: 'var(--color-dark)' }}>
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] opacity-10" style={{ background: 'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-10" style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)' }} />

      <div className="relative max-w-container mx-auto px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="reveal flex items-center gap-3 mb-6">
              <div className="w-8 h-px" style={{ background: 'var(--color-accent)' }} />
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--color-accent)' }}>Partner With Us</p>
            </div>
            <h2 className="reveal font-heading font-bold text-white mb-6" style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', lineHeight: 1.1 }}>
              Ready to Talk About Your Manufacturing Requirements?
            </h2>
            <p className="reveal reveal-delay-1 text-lg leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Whether you are an OEM, R&amp;D team, or sourcing leader, our team responds within one business day.
            </p>
            <div className="reveal reveal-delay-2 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                Get in Touch <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="btn-secondary">
                View Services
              </Link>
            </div>
          </div>

          <div className="reveal reveal-delay-2 space-y-5">
            {[
              { icon: Phone, label: 'Phone', values: ['+91 98422 66332', '+91 422 2271458'], href: 'tel:+919842266332' },
              { icon: Mail, label: 'Email', values: ['vasantha@vasanthasystems.net', 'sc@vasanthasystems.net'], href: 'mailto:vasantha@vasanthasystems.net' },
              { icon: MapPin, label: 'Address', values: ['159/2, Ondipudur, Coimbatore – 641016', 'Tamil Nadu, India'], href: null },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex items-start gap-4 rounded-xl p-5 border" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(20,184,166,0.15)' }}>
                    <Icon size={18} style={{ color: 'var(--color-accent)' }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: 'rgba(255,255,255,0.4)' }}>{item.label}</p>
                    {item.values.map((v) => (
                      item.href
                        ? <a key={v} href={item.href} className="block text-sm font-medium text-white/80 hover:text-white transition-colors">{v}</a>
                        : <p key={v} className="text-sm text-white/70">{v}</p>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
