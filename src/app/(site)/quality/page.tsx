import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ShieldCheck, CheckCircle, BadgeCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Quality',
  description: 'ISO 9001:2015 and IATF 16949:2016 certified by TUV Nord. Quality is at the core of everything at Vasantha Advanced Systems.',
}

const qualityPoints = [
  'Rigorous QA processes across entire product lifecycle',
  'Skilled technicians inspect each component',
  'Thorough testing and quality control at every stage',
  '100% final inspection on all assemblies',
  'Zero-defect approach across all production lines',
  'Automated Optical Inspection (AOI)',
  'X-Ray Inspection for complex assemblies',
  'In-Circuit Testing (ICT)',
  'Ultrasonic cleaning for uniform quality',
  'RoHS Lead Free Compliant',
]

const certifications = [
  {
    name: 'ISO 9001:2015',
    body: 'TUV Nord Cert GmbH',
    certNo: '44 100 124257',
    issued: '08 August 2018',
    image: '/images/cert-iso.png',
    scope: 'Design, Manufacture of Micro Controller Based Products for Railways, Automotive, Engineering Applications, LED Based Signal Products for Railways Application. Manufacture of PCB Assembly, Coils and Wiring Harness.',
  },
  {
    name: 'IATF 16949:2016',
    body: 'TUV Nord Cert GmbH',
    certNo: '0321639',
    issued: '08 August 2018',
    image: '/images/cert-iatf.png',
    scope: 'Design, Manufacture of Microcontroller based Products like Gas Level and Leak Indication Systems. Manufacture of PCB Assemblies and Coil Assemblies.',
  },
]

export default function QualityPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>Our Standards</p>
          <h1 className="font-heading font-bold text-white max-w-3xl" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Quality
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl leading-relaxed">
            ISO 9001:2015 and IATF 16949:2016 certified by TUV Nord. Quality is at the core of everything we do.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">

          {/* Quality statement */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20 items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>Our Commitment</p>
              <h2 className="font-heading font-bold mb-5" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: 'var(--color-text)' }}>
                Quality Built In — Not Checked In
              </h2>
              <p className="text-base leading-relaxed mb-5" style={{ color: 'var(--color-muted)' }}>
                We are ISO 9001:2015 and IATF 16949:2016 certified by TUV Nord. Quality is at the core of everything we do. Our EMS company has implemented rigorous quality assurance processes to uphold the highest standards throughout the product lifecycle.
              </p>
              <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--color-muted)' }}>
                Our commitment to quality encompasses every aspect — from design and manufacturing to testing and final delivery. By adhering to strict quality control measures, we deliver products that meet the most demanding requirements of automotive, aerospace, medical, and defence customers.
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {qualityPoints.map((point) => (
                  <div key={point} className="flex items-start gap-2">
                    <CheckCircle size={12} style={{ color: 'var(--color-accent)', marginTop: '3px', flexShrink: 0 }} />
                    <span className="text-xs leading-relaxed" style={{ color: 'var(--color-muted)' }}>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
                <Image src="/images/awards-collage.png" alt="Vasantha Advanced Systems certifications and awards" width={600} height={380} className="w-full object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl p-5 border flex items-center justify-center" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                  <Image src="/images/rohs-badge.png" alt="RoHS Lead Free Compliant" width={120} height={120} className="object-contain" />
                </div>
                <div className="rounded-xl p-5 border flex items-center gap-3" style={{ background: 'var(--color-primary)', borderColor: 'var(--color-primary-dark)' }}>
                  <ShieldCheck size={22} className="text-white shrink-0" />
                  <div>
                    <p className="font-heading font-bold text-white text-sm">Zero-Defect</p>
                    <p className="text-white/70 text-xs mt-0.5">Approach on all lines</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Certificates */}
          <div>
            <h2 className="font-heading font-bold mb-8" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: 'var(--color-text)' }}>
              Certificates
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {certifications.map((cert) => (
                <div key={cert.name} className="rounded-2xl border overflow-hidden" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                  {/* Certificate image */}
                  <div className="border-b" style={{ borderColor: 'var(--color-border)' }}>
                    <Image src={cert.image} alt={`${cert.name} Certificate`} width={600} height={450} className="w-full object-cover max-h-72 object-top" />
                  </div>
                  {/* Certificate details */}
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'var(--color-primary-light)' }}>
                        <BadgeCheck size={19} style={{ color: 'var(--color-primary)' }} />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-base mb-1" style={{ color: 'var(--color-text)' }}>{cert.name}</h3>
                        <p className="text-xs font-medium mb-1" style={{ color: 'var(--color-accent)' }}>{cert.body}</p>
                        <div className="flex gap-4 mb-3">
                          <span className="text-xs" style={{ color: 'var(--color-subtle)' }}>Cert No: {cert.certNo}</span>
                          <span className="text-xs" style={{ color: 'var(--color-subtle)' }}>Issued: {cert.issued}</span>
                        </div>
                        <p className="text-xs leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                          <span className="font-medium" style={{ color: 'var(--color-text)' }}>Scope: </span>
                          {cert.scope}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/contact"
              className="inline-flex items-center gap-2 font-semibold text-sm px-7 py-3.5 rounded-lg"
              style={{ background: 'var(--color-primary)', color: 'white' }}>
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
