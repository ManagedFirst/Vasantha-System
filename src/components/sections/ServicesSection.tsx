import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    title: 'PCB Assembly – EMS',
    desc: 'High-volume SMT and THT assembly with AOI, X-ray, and ICT verification. RoHS compliant across all lines.',
    href: '/services/pcb-assembly',
    image: '/images/pcb-smt-line.png',
  },
  {
    title: 'Box Building',
    desc: 'Complete system integration — from sub-assembly and cable harnessing through to final testing and delivery.',
    href: '/services/box-building',
    image: '/images/box-build-products.png',
  },
  {
    title: 'Coil Assemblies',
    desc: 'Custom coil winding for solenoids, transformers, energy meters, chokes, and railway applications.',
    href: '/services/coil-assemblies',
    image: '/images/coil-types.png',
  },
  {
    title: 'Wiring Harness',
    desc: 'Custom wiring harnesses for automotive, aerospace, medical, industrial, and railway applications.',
    href: '/services/wiring-harness',
    image: '/images/wiring-harness.png',
  },
  {
    title: 'Products for Railways',
    desc: 'PCB assemblies, coils, and harnesses for Indian Railways, simulators, and signal systems.',
    href: '/services/products-for-indian-railways',
    image: '/images/pcb-red-board.png',
  },
  {
    title: 'Automation Technology',
    desc: 'Microcontroller-based automation products, sensor systems, and embedded product development.',
    href: '/services/automation-technology',
    image: '/images/box-building-panel.png',
  },
  {
    title: 'Automobile Products',
    desc: 'CNG Gas Leak Detectors, Level Indicators, and sensor-based products for the automotive sector.',
    href: '/services/automobile-products',
    image: '/images/cng-detectors.png',
  },
]

export function ServicesSection() {
  return (
    <section className="section" style={{ background: 'var(--color-dark)' }}>
      <div className="max-w-container mx-auto px-6 lg:px-8">
        <div className="reveal flex items-center gap-3 mb-4">
          <div className="w-8 h-px" style={{ background: 'var(--color-accent)' }} />
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--color-accent)' }}>What We Do</p>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <h2 className="reveal font-heading font-bold text-white" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', maxWidth: '480px', lineHeight: 1.1 }}>
            End-to-End Electronics Manufacturing
          </h2>
          <Link href="/services" className="reveal btn-outline" style={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.2)' } as React.CSSProperties}>
            All Services <ArrowRight size={15} />
          </Link>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.slice(0, 6).map((service, i) => (
            <Link
              key={service.title}
              href={service.href}
              className={`reveal reveal-delay-${Math.min(i + 1, 6)} group relative rounded-2xl overflow-hidden border transition-all duration-300`}
              style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)', minHeight: '260px' }}
            >
              {/* Background image */}
              <div className="absolute inset-0 img-zoom-wrap">
                <Image src={service.image} alt={service.title} fill className="object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-300" />
              </div>
              {/* Bottom gradient */}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.97) 40%, rgba(10,22,40,0.5) 100%)' }} />
              {/* Teal border accent on hover */}
              <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" style={{ background: 'var(--color-accent)' }} />

              {/* Content */}
              <div className="relative p-7 flex flex-col justify-end h-full">
                <h3 className="font-heading font-bold text-white text-lg mb-2 group-hover:text-accent transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.55)' }}>
                  {service.desc}
                </p>
                <div className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--color-accent)' }}>
                  Learn more
                  <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1.5" />
                </div>
              </div>
            </Link>
          ))}
          {/* 7th service - automobile - full width or last card */}
          <Link
            href={services[6].href}
            className="reveal reveal-delay-6 group relative rounded-2xl overflow-hidden border transition-all duration-300 md:col-span-2 lg:col-span-1"
            style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)', minHeight: '260px' }}
          >
            <div className="absolute inset-0 img-zoom-wrap">
              <Image src={services[6].image} alt={services[6].title} fill className="object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-300" />
            </div>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.97) 40%, rgba(10,22,40,0.5) 100%)' }} />
            <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" style={{ background: 'var(--color-accent)' }} />
            <div className="relative p-7 flex flex-col justify-end h-full">
              <h3 className="font-heading font-bold text-white text-lg mb-2 group-hover:text-accent transition-colors duration-200">{services[6].title}</h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.55)' }}>{services[6].desc}</p>
              <div className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--color-accent)' }}>
                Learn more <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1.5" />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
