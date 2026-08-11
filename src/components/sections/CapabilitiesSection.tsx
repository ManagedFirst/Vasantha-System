const capabilities = [
  'SMT Assembly', 'THT Assembly', 'AOI Inspection', 'X-Ray Inspection',
  'In-Circuit Testing', 'Ultrasonic Cleaning', 'Microcontroller Assembly',
  'R&D Prototyping', 'Box Build Integration', 'Coil Winding',
  'Wiring Harness', '100% QC Inspection',
]

export function CapabilitiesSection() {
  return (
    <section className="section" style={{ background: 'white' }}>
      <div className="container-inner">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <div className="reveal" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '32px', height: '1px', background: '#14B8A6' }} />
              <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#14B8A6' }}>Capabilities</p>
            </div>
            <h2 className="reveal" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: '#1E293B', marginBottom: '20px', lineHeight: 1.1 }}>
              Precision at Every Stage
            </h2>
            <p className="reveal reveal-delay-1" style={{ color: '#475569', lineHeight: 1.8, marginBottom: '24px' }}>
              Our 160,000+ sq. ft. facility across 3 plants houses a full suite of manufacturing and testing capabilities — from SMT assembly to 100% final inspection.
            </p>
            <div className="reveal reveal-delay-2" style={{ background: '#005BAC', borderRadius: '12px', padding: '20px 24px', borderLeft: '4px solid #14B8A6' }}>
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'white', fontSize: '14px', marginBottom: '6px' }}>Zero-Defect Commitment</p>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '14px', lineHeight: 1.6 }}>
                100% inspection across all assembly lines. Certified under ISO 9001:2015 and IATF 16949:2016 by TUV Nord.
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {capabilities.map((cap, i) => (
              <div key={cap} className={`reveal card-hover reveal-delay-${Math.min(i % 3 + 1, 6)}`}
                style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '14px 16px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#14B8A6', flexShrink: 0 }} />
                <span style={{ fontSize: '14px', fontWeight: 500, color: '#1E293B' }}>{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
