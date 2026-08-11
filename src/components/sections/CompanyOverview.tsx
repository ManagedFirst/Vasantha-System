import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function CompanyOverview() {
  return (
    <section className="section" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-container mx-auto px-6 lg:px-8">

        {/* Section label */}
        <div className="reveal flex items-center gap-3 mb-16">
          <div className="w-8 h-px" style={{ background: 'var(--color-accent)' }} />
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--color-accent)' }}>About Us</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left */}
          <div>
            <h2 className="reveal font-heading font-bold mb-6" style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: 'var(--color-text)', lineHeight: 1.1 }}>
              A Trusted EMS Partner<br />
              <span style={{ color: 'var(--color-primary)' }}>Since 1995</span>
            </h2>
            <p className="reveal reveal-delay-1 text-base leading-relaxed mb-4" style={{ color: 'var(--color-muted)' }}>
              Vasantha Advanced Systems is an ISO 9001:2015 and IATF 16949:2016 certified Electronics Manufacturing Services company based in Coimbatore, Tamil Nadu, India.
            </p>
            <p className="reveal reveal-delay-2 text-base leading-relaxed mb-8" style={{ color: 'var(--color-muted)' }}>
              Since 1995, we have built a reputation as a reliable manufacturing partner for national and international companies across automotive, aerospace, medical, defence, and industrial sectors — delivering precision assemblies on time and to specification.
            </p>

            {/* 30 Years milestone */}
            <div className="reveal reveal-delay-3 rounded-2xl p-6 mb-8 border-l-4" style={{ background: 'var(--color-primary)', borderColor: 'var(--color-accent)' }}>
              <div className="flex items-baseline gap-4">
                <span className="font-heading font-black text-white" style={{ fontSize: '4rem', lineHeight: 1 }}>30</span>
                <div>
                  <p className="font-heading font-bold text-white text-sm uppercase tracking-wider">Years of Excellence</p>
                  <p className="text-white/70 text-sm mt-1">Trust, Quality &amp; Partnership</p>
                </div>
              </div>
            </div>

            <Link href="/the-company" className="reveal reveal-delay-4 btn-outline">
              Our Story <ArrowRight size={16} />
            </Link>
          </div>

          {/* Right — reception image */}
          <div className="reveal reveal-delay-2">
            <div className="relative rounded-2xl overflow-hidden img-zoom-wrap border" style={{ borderColor: 'var(--color-border)', aspectRatio: '4/3' }}>
              <Image
                src="/images/reception.png"
                alt="Vasantha Advanced Systems — Coimbatore headquarters"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width team photo — cinematic */}
        <div className="reveal relative rounded-3xl overflow-hidden img-zoom-wrap" style={{ height: '420px' }}>
          <Image
            src="/images/team-30years.png"
            alt="Vasantha Advanced Systems team — 30 years celebration"
            fill
            className="object-cover object-top"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(10,22,40,0.85) 0%, rgba(10,22,40,0.4) 50%, rgba(10,22,40,0.1) 100%)' }} />
          <div className="absolute inset-0 flex items-center px-10 lg:px-16">
            <div className="max-w-lg">
              <p className="font-heading font-bold text-white mb-3" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}>
                Built by People Who Take Pride in Precision
              </p>
              <p className="text-white/70 text-base leading-relaxed">
                Thanks to our valued customers, suppliers, and dedicated team — 30 years of EMS and Box Build excellence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
