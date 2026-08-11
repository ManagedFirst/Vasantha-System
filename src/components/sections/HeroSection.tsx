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
    <section className="relative min-h-screen flex items-center overflow-hidden bg-grid" style={{ background: 'var(--color-dark)' }}>
      {/* Full bleed background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/factory-floor.jpg"
          alt="Vasantha Advanced Systems manufacturing facility"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Layered overlays for depth */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(105deg, rgba(10,22,40,0.96) 0%, rgba(10,22,40,0.88) 45%, rgba(10,22,40,0.55) 75%, rgba(10,22,40,0.3) 100%)' }} />
        {/* Subtle teal glow bottom left */}
        <div className="absolute bottom-0 left-0 w-96 h-96 opacity-10" style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)' }} />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="relative max-w-container mx-auto px-6 lg:px-8 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Content */}
          <div>
            {/* Eyebrow */}
            <div className="hero-fade-up-1 inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8 border" style={{ background: 'rgba(20,184,166,0.12)', borderColor: 'rgba(20,184,166,0.3)' }}>
              <span className="w-2 h-2 rounded-full" style={{ background: 'var(--color-accent)', animation: 'heroPulse 2s ease infinite' }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'var(--color-accent)' }}>
                Trusted EMS Partner Since 1995
              </span>
            </div>

            {/* Headline */}
            <h1 className="hero-fade-up-2 font-heading font-bold text-white leading-none mb-6" style={{ fontSize: 'clamp(2.75rem, 5.5vw, 4.5rem)', letterSpacing: '-0.03em' }}>
              Electronics
              <span className="block" style={{ color: 'var(--color-accent)' }}>Manufacturing</span>
              <span className="block text-white">You Can Trust</span>
            </h1>

            {/* Subtext */}
            <p className="hero-fade-up-3 text-lg leading-relaxed mb-10 max-w-lg" style={{ color: 'rgba(255,255,255,0.65)' }}>
              30 years of precision EMS — PCB Assembly, Box Build, Coil Winding, and Wiring Harness solutions for automotive, aerospace, medical, and defence industries.
            </p>

            {/* CTAs */}
            <div className="hero-fade-up-4 flex flex-wrap gap-4 mb-12">
              <Link href="/contact" className="btn-primary">
                Get a Quote <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="btn-secondary">
                Our Services
              </Link>
            </div>

            {/* Certification badges */}
            <div className="hero-fade-up-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {badges.map((badge) => {
                const Icon = badge.icon
                return (
                  <div key={badge.label} className="flex items-center gap-2 rounded-lg px-3 py-2 border" style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.1)' }}>
                    <Icon size={13} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                    <span className="text-xs font-medium text-white/70">{badge.label}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right — PCB macro image with frame */}
          <div className="hero-fade-right hidden lg:block">
            <div className="relative">
              {/* Glow behind image */}
              <div className="absolute -inset-4 rounded-3xl opacity-20 blur-2xl" style={{ background: 'var(--color-primary)' }} />
              <div className="relative rounded-2xl overflow-hidden border-2 img-zoom-wrap" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                <Image
                  src="/images/pcb-macro.jpg"
                  alt="Precision PCB manufacturing"
                  width={640}
                  height={440}
                  className="w-full object-cover"
                  priority
                />
                {/* Bottom overlay with label */}
                <div className="absolute bottom-0 left-0 right-0 p-5" style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.95), transparent)' }}>
                  <p className="font-heading font-bold text-white text-sm">IATF 16949:2016 Certified</p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--color-accent)' }}>TUV Nord Cert GmbH · Essen</p>
                </div>
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -left-6 rounded-xl px-5 py-4 border shadow-2xl" style={{ background: 'var(--color-primary)', borderColor: 'rgba(255,255,255,0.1)' }}>
                <p className="font-heading font-bold text-white text-2xl leading-none">30+</p>
                <p className="text-white/70 text-xs mt-1">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade into surface */}
      <div className="absolute bottom-0 left-0 right-0 h-28" style={{ background: 'linear-gradient(to bottom, transparent, var(--color-surface))' }} />
    </section>
  )
}
