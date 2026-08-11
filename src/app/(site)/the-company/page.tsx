import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BadgeCheck, Target, Eye, Award, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'The Company',
  description: '30 years of EMS excellence. Trusted by automotive, aerospace, medical, and defence OEMs across India and internationally.',
}

const certifications = [
  'ISO 9001:2015 — TUV Nord Cert GmbH',
  'IATF 16949:2016 — TUV Nord Cert GmbH',
  'NSIC Certified',
  'SSI Certified',
  'Member — Indian Chamber of Commerce, Coimbatore',
  'Member — Coimbatore District Small Industries Association',
  'Member — Coimbatore Productivity Council',
]

export default function TheCompanyPage() {
  return (
    <>
      {/* Hero — full bleed building */}
      <section className="relative overflow-hidden" style={{ minHeight: '520px', background: 'var(--color-dark)' }}>
        <div className="absolute inset-0">
          <Image src="/images/building-new.png" alt="Vasantha Advanced Systems facility" fill className="object-cover object-center opacity-35" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(10,22,40,0.7) 0%, rgba(10,22,40,0.97) 100%)' }} />
        </div>
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative max-w-container mx-auto px-6 lg:px-8 pt-36 pb-20">
          <div className="hero-fade-up-1 flex items-center gap-3 mb-6">
            <div className="w-8 h-px" style={{ background: 'var(--color-accent)' }} />
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--color-accent)' }}>About Us</p>
          </div>
          <h1 className="hero-fade-up-2 font-heading font-bold text-white max-w-2xl" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            Vasantha Advanced<br />Systems
          </h1>
          <p className="hero-fade-up-3 text-white/60 mt-5 max-w-xl leading-relaxed text-lg">
            ISO 9001:2015 and IATF 16949:2016 certified Electronics Manufacturing Services — Coimbatore, India.
          </p>
        </div>
      </section>

      {/* Image mosaic */}
      <section style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-12 gap-4" style={{ height: '480px' }}>
            <div className="col-span-7 rounded-2xl overflow-hidden border img-zoom-wrap relative" style={{ borderColor: 'var(--color-border)' }}>
              <Image src="/images/reception.png" alt="Vasantha reception" fill className="object-cover" />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="flex-1 rounded-2xl overflow-hidden border img-zoom-wrap relative" style={{ borderColor: 'var(--color-border)' }}>
                <Image src="/images/building-old.png" alt="Vasantha facility" fill className="object-cover" />
              </div>
              <div className="flex-1 rounded-2xl overflow-hidden border img-zoom-wrap relative" style={{ borderColor: 'var(--color-border)' }}>
                <Image src="/images/pcb-smt-line.png" alt="SMT production line" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About content */}
      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Main copy */}
            <div className="lg:col-span-2">
              <div className="reveal space-y-5 text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                <p>Vasantha Advanced Systems is a leading Electronics Manufacturing Services company, established in 1995 in Coimbatore, Tamil Nadu. We are ISO 9001:2015 and IATF 16949:2016 certified, recognised by our customers for commitment to manufacturing excellence, supplier reliability, and quality.</p>
                <p>We provide services including PCB Assembly — photo and bulk manufacturing, Box Building, Coil Assemblies, and Wiring Harness Assemblies. We are committed to excel in our services with time-bound targets in accordance with defined quality policies and procedures.</p>
                <p>We have a unique electronic product development team with talented design engineers in the area of integrated research and development. We ensure harmonising the talents of various departments through integrated and participative management at every level.</p>
                <p>At Vasantha Advanced Systems, we provide regular and timely technical support for all the technological challenges of our international clients across various industries. Our systematic manufacturing leads to reliable and trustworthy relations with our clients — dependable delivery and high quality products.</p>
              </div>

              {/* 30 years */}
              <div className="reveal reveal-delay-2 mt-12 relative rounded-3xl overflow-hidden" style={{ height: '280px' }}>
                <Image src="/images/team-30years.png" alt="Vasantha team — 30 years" fill className="object-cover object-top" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.5) 60%, rgba(10,22,40,0.1) 100%)' }} />
                <div className="absolute inset-0 flex items-center px-10">
                  <div>
                    <div className="flex items-baseline gap-3 mb-3">
                      <span className="font-heading font-black text-white" style={{ fontSize: '5rem', lineHeight: 1 }}>30</span>
                      <div>
                        <p className="font-heading font-bold text-white uppercase tracking-wider text-sm">Years</p>
                        <p style={{ color: 'var(--color-accent)' }} className="text-sm font-medium">of Trust, Quality & Partnership</p>
                      </div>
                    </div>
                    <p className="text-white/65 text-sm max-w-xs">Thanks to our valued customers, suppliers, and dedicated employees.</p>
                  </div>
                </div>
              </div>

              {/* Mission / Vision */}
              <div className="reveal reveal-delay-3 grid sm:grid-cols-2 gap-5 mt-10">
                {[
                  { icon: Target, title: 'Mission', body: 'To absolutely meet the needs of our valued customers and be a Source to Resource.' },
                  { icon: Eye, title: 'Vision', body: 'To fulfill customer requirements through constant innovation, quality sourcing, and relentless striving for all-around excellence.' },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.title} className="rounded-2xl p-7 border" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: 'var(--color-primary-light)' }}>
                        <Icon size={18} style={{ color: 'var(--color-primary)' }} />
                      </div>
                      <h3 className="font-heading font-bold text-base mb-2" style={{ color: 'var(--color-text)' }}>{item.title}</h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{item.body}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="reveal rounded-2xl p-7 border" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                <div className="flex items-center gap-3 mb-5">
                  <Award size={18} style={{ color: 'var(--color-primary)' }} />
                  <h3 className="font-heading font-semibold text-sm" style={{ color: 'var(--color-text)' }}>Certifications &amp; Memberships</h3>
                </div>
                <ul className="space-y-3">
                  {certifications.map((cert) => (
                    <li key={cert} className="flex items-start gap-2.5">
                      <BadgeCheck size={13} style={{ color: 'var(--color-accent)', marginTop: '2px', flexShrink: 0 }} />
                      <span className="text-xs leading-relaxed" style={{ color: 'var(--color-muted)' }}>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cert images */}
              <div className="reveal reveal-delay-1 grid grid-cols-2 gap-3">
                <div className="rounded-xl overflow-hidden border img-zoom-wrap" style={{ borderColor: 'var(--color-border)' }}>
                  <Image src="/images/cert-iso.png" alt="ISO 9001:2015" width={200} height={250} className="w-full object-cover" />
                </div>
                <div className="rounded-xl overflow-hidden border img-zoom-wrap" style={{ borderColor: 'var(--color-border)' }}>
                  <Image src="/images/cert-iatf.png" alt="IATF 16949:2016" width={200} height={250} className="w-full object-cover" />
                </div>
              </div>

              <Link href="/about/award" className="reveal reveal-delay-2 btn-primary w-full justify-center">
                Awards &amp; Recognition <ArrowRight size={15} />
              </Link>

              <Link href="/contact" className="reveal reveal-delay-3 btn-outline w-full justify-center">
                Get a Quote <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
