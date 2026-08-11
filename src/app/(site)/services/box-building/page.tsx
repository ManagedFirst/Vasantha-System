import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Box Building Services',
  description: 'Complete system integration and box build services. Customised solutions, final testing, and production-ready assemblies.',
}

const capabilities = [
  'Complete System Integration',
  'Sub-Assembly Manufacturing',
  'Cable and Harness Integration',
  'Rack-Mount Panel Assemblies',
  'Custom Electronic Enclosures',
  'Counter and Display Units',
  'Final Assembly and Testing',
  'Production-Ready Build',
]

export default function BoxBuildingPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>Services</p>
          <h1 className="font-heading font-bold text-white max-w-3xl" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Box Building
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl leading-relaxed">
            Leading provider of box build services — innovative, customised system integration solutions engineered for precision and reliability.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">

          {/* Product images */}
          <div className="grid sm:grid-cols-2 gap-5 mb-14">
            <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
              <Image src="/images/box-build-products.png" alt="Box build products — Candy Counter and rack panel" width={600} height={380} className="w-full object-cover" />
            </div>
            <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
              <Image src="/images/box-building-panel.png" alt="Industrial control panel box build" width={600} height={380} className="w-full object-cover" />
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-5">
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                Vasantha Advanced Systems is a leading provider of box build services in the industry, offering innovative solutions to meet your unique needs. Our commitment to quality, precision, and efficiency has made us the preferred EMS partner for clients across automotive, aerospace, medical, and industrial sectors.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                We offer customised solutions from sub-assembly and cable integration through to complete system builds and final testing. Products include rack-mount panel assemblies, counter and display units, industrial control panels, and custom electronic enclosures — all verified before dispatch to ensure production-ready quality.
              </p>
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
