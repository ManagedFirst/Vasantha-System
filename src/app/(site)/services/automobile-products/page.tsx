import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Automobile Products',
  description: 'Superior quality sensor-based and electronic products for the automobile industry — CNG Gas Leak Detectors and more. IATF 16949:2016 certified.',
}

const products = [
  'CNG Gas Leak Detectors',
  'CNG Level Indicators',
  'Gas Level and Leak Indication Systems',
  'Sensor-based automotive electronics',
  'Automotive wiring harness assemblies',
  'PCB assemblies for automotive applications',
  'Microcontroller-based automotive products',
  'Embedded automotive systems',
  'IATF 16949:2016 quality certified',
]

export default function AutomobileProductsPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>Services</p>
          <h1 className="font-heading font-bold text-white max-w-3xl" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Automobile Products
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl leading-relaxed">
            Superior quality design and development of sensor-based products for the automobile industry — manufactured to IATF 16949:2016 automotive quality standards.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">

          {/* Product image */}
          <div className="mb-14">
            <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
              <Image src="/images/cng-detectors.png" alt="CNG Gas Leak Detectors for Automobiles" width={1200} height={400} className="w-full object-cover max-h-72 object-center" />
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-5">
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                Vasantha Advanced Systems provides superior quality design and development of a variety of sensor-based products for automobile industries. Our flagship automobile products include CNG Gas Leak Detectors and CNG Level Indicators — designed and manufactured to meet the safety and performance requirements of the automotive sector.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                All automobile products are manufactured in compliance with IATF 16949:2016 — the internationally recognised automotive quality management standard certified by TUV Nord. Our IATF scope specifically covers the design and manufacture of gas level and leak indication systems.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                Our engineering team supports customers from design validation and prototype through to high-volume production, ensuring every product meets specification, performance, and safety requirements for automotive applications.
              </p>
            </div>

            <div className="space-y-5">
              <div className="rounded-xl p-6 border" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                <h3 className="font-heading font-semibold text-sm mb-4" style={{ color: 'var(--color-text)' }}>Products &amp; Capabilities</h3>
                <ul className="space-y-2.5">
                  {products.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <CheckCircle size={13} style={{ color: 'var(--color-accent)', marginTop: '2px', flexShrink: 0 }} />
                      <span className="text-sm" style={{ color: 'var(--color-muted)' }}>{p}</span>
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
