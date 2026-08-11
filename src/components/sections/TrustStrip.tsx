const certifications = ['ISO 9001:2015', 'IATF 16949:2016', 'NSIC Certified', 'SSI Certified', 'Est. 1995']

export function TrustStrip() {
  return (
    <section style={{ borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0', background: 'white' }}>
      <div className="container-inner" style={{ padding: '16px 2rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#94A3B8' }}>Certified Standards</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '24px' }}>
            {certifications.map((cert) => (
              <div key={cert} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#14B8A6' }} />
                <span style={{ fontSize: '14px', fontWeight: 500, color: '#475569' }}>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
