import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, ArrowRight, Package, TrendingUp, Shield, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Supply Chain Management',
  description: 'Vasantha Advanced Systems supply chain management — optimised procurement, inventory management, and on-time delivery for EMS manufacturing.',
}

const pillars = [
  { icon: Package, title: 'Procurement Excellence', desc: 'Strong partnerships with reputable component suppliers, sourcing high-quality materials at competitive prices.' },
  { icon: TrendingUp, title: 'Demand Forecasting', desc: 'Our dedicated supply chain team works diligently to manage inventory and forecast demand to ensure smooth production.' },
  { icon: Shield, title: 'Disruption Mitigation', desc: 'Proactive identification of long lead time and obsolete parts with suitable alternate recommendations from our design phase.' },
  { icon: Clock, title: 'On-Time Delivery', desc: 'Streamlined supply chain processes reduce costs and ensure timely delivery of your products to market.' },
]

export default function SupplyChainPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>About Us</p>
          <h1 className="font-heading font-bold text-white max-w-3xl" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Supply Chain Management
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl leading-relaxed">
            Efficient supply chain management is vital for the success of any electronic product. At Vasantha Advanced Systems, we excel in optimising the supply chain to ensure smooth and uninterrupted production.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                Our materials team closely interfaces with our in-house design team during the design phase to identify long lead time and obsolete parts, and to provide suitable alternate recommendations. This precise coordination is essential to the successful delivery of quick-turn prototypes and a smooth transition into production.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                We have established strong partnerships with reputable component suppliers, allowing us to source high-quality materials at competitive prices. Our dedicated supply chain team works diligently to manage inventory, forecast demand, and mitigate potential disruptions.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                By leveraging our expertise and industry connections, we help streamline your supply chain, reduce costs, and ensure timely delivery of your products.
              </p>

              <div className="grid sm:grid-cols-2 gap-5 pt-4">
                {pillars.map((pillar) => {
                  const Icon = pillar.icon
                  return (
                    <div key={pillar.title} className="rounded-xl p-6 border" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ background: 'var(--color-primary-light)' }}>
                        <Icon size={18} style={{ color: 'var(--color-primary)' }} />
                      </div>
                      <h3 className="font-heading font-semibold text-sm mb-2" style={{ color: 'var(--color-text)' }}>{pillar.title}</h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{pillar.desc}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-xl p-6 border" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                <h3 className="font-heading font-semibold text-sm mb-4" style={{ color: 'var(--color-text)' }}>Supply Chain Contact</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-muted)' }}>
                  For supply chain enquiries and sourcing requirements, contact our dedicated supply chain team.
                </p>
                <a href="mailto:sc@vasanthasystems.net"
                  className="flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--color-primary)' }}>
                  sc@vasanthasystems.net
                </a>
              </div>
              <Link href="/contact"
                className="flex items-center justify-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-lg w-full"
                style={{ background: 'var(--color-primary)', color: 'white' }}>
                Get in Touch <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
