import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ShieldCheck, Award, Clock } from 'lucide-react'

const badges = [
  { icon: ShieldCheck, label: 'ISO 9001:2015' },
  { icon: ShieldCheck, label: 'IATF 16949:2016' },
  { icon: Award, label: 'India SME 100' },
  { icon: Clock, label: 'Est. 1995' },
]

export function HeroSection() {
  return (
    <section className="relative flex items-center overflow-hidden" style={{ minHeight: '100vh', background: 'var(--color-dark)' }}>
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/factory-floor.png"
          alt="Vasantha Advanced Systems manufacturing facility"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Strong dark overlay so text is always readable */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(105deg, rgba(10,22,40,0.97) 0%, rgba(10,22,40,0.93) 40%, rgba(10,22,40,0.75) 70%, rgba(10,22,40,0.5) 100%)' }} />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Teal glow */}
      <div className="absolute bottom-0 left-0 w-96 h-96 opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #14B8A6 0%, transparent 70%)' }} />

      <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Content */}
          <div>
            <div className="hero-fade-up-1 inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8"
              style={{ background: 'rgba(20,184,166,0.12)', border: '1px solid rgba(20,184,166,0.3)' }}>
              <span className="w-2 h-2 rounded-full" style={{ background: '#14B8A6' }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#14B8A6' }}>
                Trusted EMS Partner Since 1995
              </span>
            </div>

            <h1 className="hero-fade-up-2 font-heading font-bold text-white leading-none mb-6"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)', letterSpacing: '-0.03em' }}>
              Electronics
              <span className="block" style={{ color: '#14B8A6' }}>Manufacturing</span>
              <span className="block">You Can Trust</span>
            </h1>

            <p className="hero-fade-up-3 text-lg leading-relaxed mb-10 max-w-lg"
              style={{ color: 'rgba(255,255,255,0.65)' }}>
              30 years of precision EMS — PCB Assembly, Box Build, Coil Winding, and Wiring Harness solutions for automotive, aerospace, medical, and defence industries.
            </p>

            <div className="hero-fade-up-4 flex flex-wrap gap-4 mb-12">
              <Link href="/contact"
                className="inline-flex items-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-lg text-white transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: '#005BAC' }}>
                Get a Quote <ArrowRight size={16} />
              </Link>
              <Link href="/services"
                className="inline-flex items-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-lg transition-all duration-200"
                style={{ border: '2px solid rgba(255,255,255,0.25)', color: 'rgba(255,255,255,0.85)', background: 'rgba(255,255,255,0.07)' }}>
                Our Services
              </Link>
            </div>

            {/* Badges */}
            <div className="hero-fade-up-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {badges.map((badge) => {
                const Icon = badge.icon
                return (
                  <div key={badge.label} className="flex items-center gap-2 rounded-lg px-3 py-2"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <Icon size={13} style={{ color: '#14B8A6', flexShrink: 0 }} />
                    <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>{badge.label}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right — PCB image card */}
          <div className="hero-fade-right hidden lg:block">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl opacity-15 blur-2xl pointer-events-none"
                style={{ background: '#005BAC' }} />
              <div className="relative rounded-2xl overflow-hidden"
                style={{ border: '2px solid rgba(255,255,255,0.1)' }}>
                <Image
                  src="/images/pcb-macro.jpg"
                  alt="Precision PCB manufacturing"
                  width={640}
                  height={440}
                  className="w-full object-cover"
                  priority
                />
                <div className="absolute bottom-0 left-0 right-0 p-5"
                  style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.95), transparent)' }}>
                  <p className="font-heading font-bold text-white text-sm">IATF 16949:2016 Certified</p>
                  <p className="text-xs mt-0.5" style={{ color: '#14B8A6' }}>TUV Nord Cert GmbH · Essen</p>
                </div>
              </div>
              {/* Floating stat */}
              <div className="absolute -bottom-5 -left-5 rounded-xl px-5 py-4 shadow-2xl"
                style={{ background: '#005BAC', border: '1px solid rgba(255,255,255,0.1)' }}>
                <p className="font-heading font-bold text-white text-2xl leading-none">30+</p>
                <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.7)' }}>Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #F8FAFC)' }} />
    </section>
  )
}
