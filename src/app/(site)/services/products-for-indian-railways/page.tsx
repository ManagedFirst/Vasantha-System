import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Products for Indian Railways',
  description: 'Vasantha Advanced Systems manufactures and supplies PCB assemblies, coil assemblies, and wiring harnesses for Indian Railways and related applications.',
}

const products = [
  'PCB Assemblies for Railway signalling and control systems',
  'Coil Assemblies — Energy Meter Coils, Solenoid Coils',
  'Wiring Harness for Railways and Simulators',
  'Car Driving Simulator wiring kits',
  'Gas Analyzer and Smoke Meter assemblies',
  'Ground Power Supply for aircraft',
  'Fuel Dispensing system assemblies',
  'Microcontroller-based products for Railway applications',
  'Electrical Control Panel Assemblies',
  'Frequency Meters and LCR Meter components',
]

export default function RailwaysPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>Services</p>
          <h1 className="font-heading font-bold text-white max-w-3xl" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Products for Indian Railways
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl leading-relaxed">
            Manufacturing and supplying high-quality electronic assemblies for Indian Railways, simulators, and associated defence and infrastructure applications.
          </p>
        </div>
      </section>
      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-5">
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                Vasantha Advanced Systems has extensive experience manufacturing and supplying electronic assemblies to Southern Railways and related applications. Our product range for the railways sector spans PCB assemblies, coil assemblies, wiring harnesses, and microcontroller-based products — all manufactured to specification and verified through 100% quality inspection.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                We manufacture different types of wiring harnesses and wiring kits as per customer requirements for screw compressors, car driving simulators, gas analysers, smoke meters, ground power supply for aircraft, and fuel dispensing applications. Our coil assemblies for railway applications include energy meter coils, solenoid coils, and specialised railway signalling components.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                We possess adequate experience in the indigenisation of imported coils and have been a trusted supply partner for Indian Railways for over two decades.
              </p>
            </div>
            <div className="space-y-5">
              <div className="rounded-xl p-6 border" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                <h3 className="font-heading font-semibold text-sm mb-4" style={{ color: 'var(--color-text)' }}>Products &amp; Components</h3>
                <ul className="space-y-2.5">
                  {products.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <CheckCircle size={13} style={{ color: 'var(--color-accent)', marginTop: '2px', flexShrink: 0 }} />
                      <span className="text-xs leading-relaxed" style={{ color: 'var(--color-muted)' }}>{p}</span>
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
