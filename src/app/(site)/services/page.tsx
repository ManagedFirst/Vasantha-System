import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { services } from '@/lib/data/siteData'

export const metadata: Metadata = {
  title: 'EMS Services',
  description:
    'End-to-end electronics manufacturing services: PCB Assembly, Box Building, Coil Assemblies, and Wiring Harness. ISO certified.',
}

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>
            What We Do
          </p>
          <h1
            className="font-heading font-bold text-white max-w-3xl"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            End-to-End Electronics Manufacturing Services
          </h1>
          <p className="text-white/60 mt-5 max-w-2xl leading-relaxed">
            From design support to high-volume production — all EMS capabilities under one roof,
            with a single point of quality accountability.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div
                key={service.slug}
                className="rounded-xl p-8 border"
                style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}
              >
                <h2
                  className="font-heading font-bold text-xl mb-4"
                  style={{ color: 'var(--color-text)' }}
                >
                  {service.title}
                </h2>
                <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--color-muted)' }}>
                  {service.shortDesc}
                </p>
                <ul className="space-y-2 mb-8">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-2">
                      <CheckCircle size={13} style={{ color: 'var(--color-accent)' }} />
                      <span className="text-sm" style={{ color: 'var(--color-muted)' }}>{cap}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-2 text-sm font-medium"
                  style={{ color: 'var(--color-primary)' }}
                >
                  Learn more <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
