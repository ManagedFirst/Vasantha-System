import Link from 'next/link'
import Image from 'next/image'

const services = [
  { title: 'PCB Assembly – EMS', desc: 'High-volume SMT and THT assembly with AOI, X-ray, and ICT verification. RoHS compliant.', href: '/services/pcb-assembly', image: '/images/pcb-smt-line.png' },
  { title: 'Box Building', desc: 'Complete system integration from sub-assembly through to final testing and delivery.', href: '/services/box-building', image: '/images/box-build-products.png' },
  { title: 'Coil Assemblies', desc: 'Custom coil winding for solenoids, transformers, energy meters, and railway applications.', href: '/services/coil-assemblies', image: '/images/coil-types.png' },
  { title: 'Wiring Harness', desc: 'Custom wiring harnesses for automotive, aerospace, medical, and industrial sectors.', href: '/services/wiring-harness', image: '/images/wiring-harness.png' },
  { title: 'Products for Railways', desc: 'PCB assemblies, coils, and harnesses for Indian Railways, simulators, and signal systems.', href: '/services/products-for-indian-railways', image: '/images/pcb-red-board.png' },
  { title: 'Automation Technology', desc: 'Microcontroller-based automation products, sensor systems, and embedded product development.', href: '/services/automation-technology', image: '/images/box-building-panel.png' },
  { title: 'Automobile Products', desc: 'CNG Gas Leak Detectors, Level Indicators, and sensor-based automotive products.', href: '/services/automobile-products', image: '/images/cng-detectors.png' },
]

export function ServicesSection() {
  return (
    <section className="section" style={{ background: '#0A1628' }}>
      <div className="container-inner">
        <div className="reveal" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: '#14B8A6' }} />
          <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#14B8A6' }}>What We Do</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', marginBottom: '3rem' }}>
          <h2 className="reveal" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', color: 'white', lineHeight: 1.1, maxWidth: '480px' }}>
            End-to-End Electronics Manufacturing
          </h2>
          <Link href="/services" className="reveal hover-service-link">All Services →</Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {services.map((service, i) => (
            <Link key={service.title} href={service.href} className={`reveal reveal-delay-${Math.min(i + 1, 6)} hover-service-card`}>
              <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
                <Image src={service.image} alt={service.title} fill className="service-card-img" style={{ objectFit: 'cover' }} />
              </div>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,22,40,0.97) 40%, rgba(10,22,40,0.5) 100%)' }} />
              <div style={{ position: 'relative', padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'white', fontSize: '17px', marginBottom: '8px' }}>{service.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '14px', lineHeight: 1.6, marginBottom: '16px' }}>{service.desc}</p>
                <span style={{ color: '#14B8A6', fontSize: '14px', fontWeight: 600 }}>Learn more →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
