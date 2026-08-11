'use client'
import { Car, Plane, HeartPulse, Shield, Zap, Factory, Train, Wifi } from 'lucide-react'
import { useState } from 'react'

const industries = [
  { name: 'Automotive', Icon: Car },
  { name: 'Aerospace', Icon: Plane },
  { name: 'Medical', Icon: HeartPulse },
  { name: 'Defence', Icon: Shield },
  { name: 'Energy', Icon: Zap },
  { name: 'Industrial', Icon: Factory },
  { name: 'Railways', Icon: Train },
  { name: 'IoT & Smart Mobility', Icon: Wifi },
]

function IndustryCard({ name, Icon }: { name: string; Icon: React.ComponentType<{ size?: number; color?: string }> }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'white', border: `1px solid ${hovered ? '#14B8A6' : '#E2E8F0'}`,
        borderRadius: '16px', padding: '28px 16px', textAlign: 'center',
        transition: 'all 0.2s', transform: hovered ? 'translateY(-4px)' : 'none',
        boxShadow: hovered ? '0 16px 40px rgba(0,0,0,0.1)' : 'none', cursor: 'default',
      }}>
      <div style={{
        width: '56px', height: '56px', borderRadius: '16px', margin: '0 auto 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: hovered ? '#005BAC' : '#E8F1FB',
        transition: 'background 0.2s',
      }}>
        <Icon size={24} color={hovered ? 'white' : '#005BAC'} />
      </div>
      <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '14px', color: '#1E293B' }}>{name}</p>
    </div>
  )
}

export function IndustriesSection() {
  return (
    <section className="section" style={{ background: '#F8FAFC' }}>
      <div className="container-inner">
        <div className="reveal" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: '#14B8A6' }} />
          <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#14B8A6' }}>Industries We Serve</p>
        </div>
        <h2 className="reveal" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: '#1E293B', marginBottom: '3.5rem', lineHeight: 1.1 }}>
          Built for the Most<br />Demanding Industries
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px' }}>
          {industries.map((item, i) => (
            <div key={item.name} className={`reveal reveal-delay-${Math.min(i + 1, 6)}`}>
              <IndustryCard name={item.name} Icon={item.Icon} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
