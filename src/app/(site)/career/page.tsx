import type { Metadata } from 'next'
import Link from 'next/link'
import { Users, TrendingUp, Globe, ArrowRight, Briefcase } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Career',
  description: 'Join Vasantha Advanced Systems — a positive working environment with professional growth, international exposure, and endless career opportunities in EMS.',
}

const whyJoin = [
  { icon: Users, title: 'Collaborative Culture', desc: 'A positive working environment where one can grow professionally and is encouraged to share ideas and advance their skills.' },
  { icon: TrendingUp, title: 'Career Growth', desc: 'By joining Vasantha, you discover that working for this company creates endless career opportunities. We move forward as a team and strive for mutual growth and development.' },
  { icon: Globe, title: 'International Exposure', desc: 'For experienced professionals, our international and innovative working culture offers countless opportunities — new career paths and development areas.' },
  { icon: Briefcase, title: 'Skilled Team', desc: 'The key to our success is in having skilled employees who are committed to always remain one step ahead. We are always looking for talented people.' },
]

const openRole = {
  title: 'Procurement / Sourcing Engineer',
  type: 'Full-time',
  location: 'Coimbatore, Tamil Nadu',
  experience: '3–5 years',
  responsibilities: [
    'Perform BOM analysis and accurate cost estimation',
    'Source electronic components, PCBs, and related materials',
    'Manage vendor identification, negotiation, and supplier relationships',
    'Coordinate with Engineering, Production, and Operations teams',
    'Track market trends, pricing fluctuations, and supply risks',
    'Support procurement planning using ERP or sourcing tools',
  ],
  requirements: [
    '3–5+ years of experience in EMS sourcing or procurement',
    'Strong knowledge of electronic components and supply chain processes',
    'Hands-on experience in pricing, negotiation, and vendor management',
    'Familiarity with ERP / procurement systems',
    'Excellent communication and coordination skills',
  ],
}

export default function CareerPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>Join Us</p>
          <h1 className="font-heading font-bold text-white max-w-3xl" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Career
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl leading-relaxed">
            VAS offers a positive working environment where you can grow professionally and are encouraged to share ideas and advance your skills.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">

          {/* Why join */}
          <div className="mb-16">
            <h2 className="font-heading font-bold mb-8" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: 'var(--color-text)' }}>
              Why Join Vasantha Advanced Systems
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {whyJoin.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="rounded-xl p-6 border" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: 'var(--color-primary-light)' }}>
                      <Icon size={19} style={{ color: 'var(--color-primary)' }} />
                    </div>
                    <h3 className="font-heading font-semibold text-sm mb-2" style={{ color: 'var(--color-text)' }}>{item.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{item.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Current opening */}
          <div className="mb-16">
            <h2 className="font-heading font-bold mb-6" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: 'var(--color-text)' }}>
              Current Opening
            </h2>
            <div className="rounded-2xl border overflow-hidden" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
              <div className="p-6 border-b" style={{ borderColor: 'var(--color-border)', background: 'var(--color-primary)' }}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-heading font-bold text-white text-lg mb-2">{openRole.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {[openRole.type, openRole.location, `${openRole.experience} experience`].map((tag) => (
                        <span key={tag} className="text-xs font-medium bg-white/20 text-white px-3 py-1 rounded-full">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <a href="mailto:vasantha@vasanthasystems.net?subject=Application — Procurement / Sourcing Engineer"
                    className="inline-flex items-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-lg bg-white shrink-0"
                    style={{ color: 'var(--color-primary)' }}>
                    Apply Now <ArrowRight size={14} />
                  </a>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x" style={{ borderColor: 'var(--color-border)' }}>
                <div className="p-6">
                  <h4 className="font-heading font-semibold text-sm mb-4" style={{ color: 'var(--color-text)' }}>Key Responsibilities</h4>
                  <ul className="space-y-2.5">
                    {openRole.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: 'var(--color-accent)' }} />
                        <span className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-6">
                  <h4 className="font-heading font-semibold text-sm mb-4" style={{ color: 'var(--color-text)' }}>Requirements</h4>
                  <ul className="space-y-2.5">
                    {openRole.requirements.map((r) => (
                      <li key={r} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: 'var(--color-primary)' }} />
                        <span className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* General application CTA */}
          <div className="rounded-2xl p-10 text-center" style={{ background: 'var(--color-dark)' }}>
            <h2 className="font-heading font-bold text-white mb-4" style={{ fontSize: 'clamp(1.25rem, 2vw, 1.75rem)' }}>
              Don&apos;t See Your Role?
            </h2>
            <p className="text-white/60 leading-relaxed mb-8 max-w-lg mx-auto text-sm">
              We are always looking for skilled employees. Send us your application and we will get in touch when a suitable role opens.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="mailto:vasantha@vasanthasystems.net?subject=General Application"
                className="inline-flex items-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-lg"
                style={{ background: 'var(--color-primary)', color: 'white' }}>
                Send Application <ArrowRight size={15} />
              </a>
              <a href="tel:+917904031824"
                className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Job enquiries: +91 79040 31824
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
