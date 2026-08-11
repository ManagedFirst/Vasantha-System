import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Wiring Harness Assembly Services',
  description: 'Custom wiring harness assemblies for automotive, aerospace, medical, and industrial applications.',
}

const capabilities = [
  'Automotive Wiring Harnesses',
  'Aerospace Grade Assemblies',
  'Medical Device Harnesses',
  'Industrial Control Harnesses',
  'Railway and Simulator Wiring Kits',
  'Screw Compressor Wiring',
  'Gas Analyzer and Smoke Meter Harnesses',
  'Multi-Conductor Cable Assemblies',
  'Custom Design and Engineering',
]

export default function WiringHarnessPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>Services</p>
          <h1 className="font-heading font-bold text-white max-w-3xl" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Wiring Harness Assemblies
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl leading-relaxed">
            Comprehensive wiring harness solutions for automotive, aerospace, medical, and industrial sectors — designed and manufactured to specification.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">

          {/* Product image */}
          <div className="mb-14">
            <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
              <Image src="/images/wiring-harness.png" alt="Wiring harness assemblies by Vasantha Advanced Systems" width={1200} height={500} className="w-full object-cover max-h-80" />
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-5">
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                As a leading provider of wiring harness assembly services, Vasantha Systems offers a comprehensive range of solutions to meet the diverse needs of our clients. We specialise in designing and manufacturing custom wiring harnesses for various applications in the automotive, aerospace, medical, and industrial sectors.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                We manufacture different types of wiring harnesses and wiring kits as per customer requirements — for screw compressors, car driving simulators, gas analysers, smoke meters, ground power supply for aircraft, and fuel dispensing systems. Every harness is manufactured to exact specification and verified through our quality control process.
              </p>

              {/* YouTube video */}
              <div className="rounded-xl overflow-hidden border mt-4" style={{ borderColor: 'var(--color-border)', aspectRatio: '16/9' }}>
                <iframe
                  src="https://www.youtube.com/embed/TS-vKbLsTeI"
                  title="Wiring Harness Assembly — Vasantha Advanced Systems"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-xl p-6 border" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                <h3 className="font-heading font-semibold text-sm mb-4" style={{ color: 'var(--color-text)' }}>Capabilities</h3>
                <ul className="space-y-2.5">
                  {capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <CheckCircle size={13} style={{ color: 'var(--color-accent)', marginTop: '2px', flexShrink: 0 }} />
                      <span className="text-sm" style={{ color: 'var(--color-muted)' }}>{cap}</span>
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
