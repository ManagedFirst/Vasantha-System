import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Coil Assemblies',
  description: 'Custom coil assembly and winding — solenoids, transformers, toroidal coils, energy meter coils. Design, prototyping and QC.',
}

const types = [
  'Solenoid Coils',
  'Current Transformers',
  'Miniature Coils',
  'Ferrite Transformers',
  'Toroidal Coils',
  'Drum Core Coils',
  'Pump Coils',
  'Energy Meter Coils',
  'Choke Coils',
  'Railway Supply Coils',
]

export default function CoilAssembliesPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>Services</p>
          <h1 className="font-heading font-bold text-white max-w-3xl" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Coil Assemblies
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl leading-relaxed">
            Wide-ranging coil assembly and winding services — from design and prototyping through to production, testing, and quality control.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">

          {/* Product image */}
          <div className="mb-14">
            <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
              <Image src="/images/coil-types.png" alt="Different types of coil assemblies manufactured by Vasantha Advanced Systems" width={1200} height={500} className="w-full object-cover max-h-80" />
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-5">
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                We offer a wide range of coil assembly services tailored to meet the specific needs of our clients — providing customised coil assembly, design and prototyping, coil winding, and testing and quality control.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                We possess adequate experience in indigenisation of imported coils and manufacture different types of coils for railways, industrial, and energy applications. Our dedicated facility is equipped with imported LCR meters, turn testers, and precision winding equipment to ensure consistent quality across every production run.
              </p>

              {/* YouTube video */}
              <div className="rounded-xl overflow-hidden border mt-4" style={{ borderColor: 'var(--color-border)', aspectRatio: '16/9' }}>
                <iframe
                  src="https://www.youtube.com/embed/rQ6q2iSpZOY?start=20"
                  title="Coil Assembly Manufacturing — Vasantha Advanced Systems"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-xl p-6 border" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                <h3 className="font-heading font-semibold text-sm mb-4" style={{ color: 'var(--color-text)' }}>Coil Types</h3>
                <ul className="space-y-2.5">
                  {types.map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <CheckCircle size={13} style={{ color: 'var(--color-accent)', marginTop: '2px', flexShrink: 0 }} />
                      <span className="text-sm" style={{ color: 'var(--color-muted)' }}>{t}</span>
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
