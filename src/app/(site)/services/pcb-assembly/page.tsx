import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'PCB Assembly – EMS',
  description: 'High-quality PCB Assembly — SMT and THT, AOI, X-Ray, ICT. ISO 9001:2015 and IATF 16949:2016 certified. Coimbatore, India.',
}

const capabilities = [
  'Surface Mount Technology (SMT) Assembly',
  'Through-Hole Technology (THT) Assembly',
  'Automated Optical Inspection (AOI)',
  'X-Ray Inspection',
  'In-Circuit Testing (ICT)',
  'Photo and bulk manufacturing runs',
  'Microcontroller-Based Product Assembly',
  'RoHS Lead Free Compliant manufacturing',
  'Ultrasonic cleaning',
  '100% Final Inspection',
]

export default function PCBAssemblyPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>Services</p>
          <h1 className="font-heading font-bold text-white max-w-3xl" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            PCB Assembly – EMS
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl leading-relaxed">
            High-quality and cost-effective PCB assembly for photo and bulk manufacturing runs. Advanced SMT lines, AOI, X-ray, and ICT ensure every board meets specification before dispatch.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">

          {/* Image gallery */}
          <div className="grid md:grid-cols-3 gap-4 mb-14">
            <div className="md:col-span-2 rounded-xl overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
              <Image src="/images/pcb-smt-line.png" alt="SMT production line at Vasantha Advanced Systems" width={800} height={450} className="w-full object-cover h-64 md:h-80" />
            </div>
            <div className="flex flex-col gap-4">
              <div className="rounded-xl overflow-hidden border flex-1" style={{ borderColor: 'var(--color-border)' }}>
                <Image src="/images/pcb-engineers.png" alt="PCB assembly engineers" width={400} height={200} className="w-full object-cover h-full" />
              </div>
              <div className="rounded-xl overflow-hidden border flex-1" style={{ borderColor: 'var(--color-border)' }}>
                <Image src="/images/pcb-red-board.png" alt="PCB board close-up" width={400} height={200} className="w-full object-cover h-full" />
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-5">
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                Vasantha Advanced Systems is a trusted partner for PCB assembly services, offering high-quality and cost-effective solutions to meet your electronic manufacturing needs. With advanced technology, expert staff, and a commitment to quality, we help you bring your products to market faster and more efficiently.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                Our PCB assembly capabilities span both Surface Mount Technology (SMT) and Through-Hole Technology (THT), supported by a full suite of inspection and testing equipment including AOI, X-ray inspection, and in-circuit testing. We are RoHS Lead Free Compliant across all assembly lines.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                Certified under ISO 9001:2015 and IATF 16949:2016 by TUV Nord — our systematic manufacturing process ensures reliable quality and trustworthy delivery for every customer, every time.
              </p>

              {/* PCB board image */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
                  <Image src="/images/pcb-board.png" alt="PCB board design" width={400} height={250} className="w-full object-cover" />
                </div>
                <div className="rounded-xl overflow-hidden border flex items-center justify-center p-8" style={{ borderColor: 'var(--color-border)', background: 'var(--color-card)' }}>
                  <Image src="/images/rohs-badge.png" alt="RoHS Lead Free Compliant" width={160} height={160} className="object-contain" />
                </div>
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
