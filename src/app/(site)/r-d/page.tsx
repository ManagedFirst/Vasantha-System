import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, FlaskConical, Cpu, Zap, Layers } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Research & Development',
  description: 'Vasantha Advanced Systems R&D — concept to prototype to bulk production. In-house electronics and mechanical R&D facility in Coimbatore.',
}

const capabilities = [
  { icon: FlaskConical, title: 'Concept to Prototype', desc: 'Our versatile team of experienced engineers takes new developments from the concept stage through to prototypes quickly, enabling customers to map their path to bulk production.' },
  { icon: Cpu, title: 'Microcontroller-Based Products', desc: 'Dedicated R&D facility for developing microcontroller-based projects — from design and firmware development through to testing and validation.' },
  { icon: Layers, title: 'Embedded Systems', desc: 'In-house electronics and mechanical R&D for embedded product development, supporting customers from prototype to high-volume production.' },
  { icon: Zap, title: 'Quick Prototype Turnaround', desc: 'The pace from concept to prototype is quick, enabling customers to validate designs and move rapidly into batch and bulk volumes.' },
]

export default function RDPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>Innovation</p>
          <h1 className="font-heading font-bold text-white max-w-3xl" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Research &amp; Development
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl leading-relaxed">
            A versatile team of experienced engineers turning new developments from the concept stage to prototypes and into bulk volumes for the market.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                At Vasantha Advanced Systems, we have a versatile team of experienced engineers involved in Research and Design that turns out new developments for our customers from the concept stage to prototypes and then into bulk volumes for the market.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                The pace from concept to prototype is quick — enabling our customers to map their way for the bulk. Our state-of-the-art manufacturing facilities, combined with in-house electronics and mechanical R&D, make us a complete EMS partner from design and prototyping to high-volume production and box build integration.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                We have a dedicated R&D facility for developing microcontroller-based projects, with our team of engineers supporting customers through concept validation, PCB design, firmware development, prototyping, and production ramp-up.
              </p>

              <div className="grid sm:grid-cols-2 gap-5 pt-2">
                {capabilities.map((cap) => {
                  const Icon = cap.icon
                  return (
                    <div key={cap.title} className="rounded-xl p-6 border" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ background: 'var(--color-primary-light)' }}>
                        <Icon size={18} style={{ color: 'var(--color-primary)' }} />
                      </div>
                      <h3 className="font-heading font-semibold text-sm mb-2" style={{ color: 'var(--color-text)' }}>{cap.title}</h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{cap.desc}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="space-y-5">
              {/* R&D icon */}
              <div className="rounded-xl p-8 border flex items-center justify-center" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                <Image src="/images/rd-icon.png" alt="R&D — Vasantha Advanced Systems" width={160} height={160} className="object-contain" />
              </div>

              <div className="rounded-xl p-6 border" style={{ background: 'var(--color-primary)', borderColor: 'var(--color-primary-dark)' }}>
                <h3 className="font-heading font-semibold text-white text-sm mb-3">R&D Process</h3>
                <ul className="space-y-2.5">
                  {['Concept validation', 'PCB design and layout', 'Firmware development', 'Prototype build and test', 'Design for manufacture (DFM)', 'Production ramp-up support'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-white/80">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--color-accent)' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Link href="/contact"
                className="flex items-center justify-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-lg w-full"
                style={{ background: 'var(--color-primary)', color: 'white' }}>
                Discuss Your R&D Needs <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
