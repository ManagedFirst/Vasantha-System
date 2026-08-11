import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Automation Technology',
  description: 'Vasantha Advanced Systems automation technology — microcontroller-based products, automated assembly, and sensor-based solutions for industrial applications.',
}

const capabilities = [
  'Microcontroller-based timers and counters',
  'Automated assembly line solutions',
  'Sensor-based automation products',
  'Embedded system development',
  'Industrial control panel assemblies',
  'Precision inspection and testing automation',
  'Custom automation product design',
  'Prototype to production support',
]

export default function AutomationPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>Services</p>
          <h1 className="font-heading font-bold text-white max-w-3xl" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Automation Technology
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl leading-relaxed">
            Comprehensive automation technology products — microcontroller-based systems, sensor-based solutions, and embedded product development for industrial, automotive, and infrastructure applications.
          </p>
        </div>
      </section>
      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-5">
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                Vasantha Advanced Systems is a leading provider of automation technology products, offering a comprehensive range of solutions to meet the diverse needs of our clients in automotive, aerospace, medical, and industrial sectors.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                We leverage advanced technologies, including automated assembly lines and precision inspection equipment, to ensure high-quality production and efficiency. Our dedicated R&D facility supports the development of microcontroller-based products from concept to bulk production — with quick prototype turnaround enabling customers to validate designs rapidly.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                From embedded system development and industrial control panels to sensor-based automation products, our engineering team works with customers to deliver tailored automation solutions that meet exacting performance and quality requirements.
              </p>
            </div>
            <div className="space-y-5">
              <div className="rounded-xl p-6 border" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                <h3 className="font-heading font-semibold text-sm mb-4" style={{ color: 'var(--color-text)' }}>Capabilities</h3>
                <ul className="space-y-2.5">
                  {capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-2.5">
                      <CheckCircle size={13} style={{ color: 'var(--color-accent)', marginTop: '2px', flexShrink: 0 }} />
                      <span className="text-sm" style={{ color: 'var(--color-muted)' }}>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/contact"
                className="flex items-center justify-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-lg w-full"
                style={{ background: 'var(--color-primary)', color: 'white' }}>
                Request a Quote <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
