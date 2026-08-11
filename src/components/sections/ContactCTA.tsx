import Link from 'next/link'

export function ContactCTA() {
  return (
    <section style={{ background: '#0A1628', position: 'relative', overflow: 'hidden' }}>
      <div className="bg-grid" style={{ position: 'absolute', inset: 0, opacity: 0.3 }} />
      <div className="container-inner" style={{ position: 'relative', padding: '6rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <div className="reveal" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <div style={{ width: '32px', height: '1px', background: '#14B8A6' }} />
              <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#14B8A6' }}>Partner With Us</p>
            </div>
            <h2 className="reveal" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: 'white', lineHeight: 1.1, marginBottom: '24px' }}>
              Ready to Talk About Your Manufacturing Requirements?
            </h2>
            <p className="reveal reveal-delay-1" style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: '40px', fontSize: '18px' }}>
              Whether you are an OEM, R&amp;D team, or sourcing leader, our team responds within one business day.
            </p>
            <div className="reveal reveal-delay-2" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              <Link href="/contact" className="hover-btn-primary">Get in Touch →</Link>
              <Link href="/services" className="hover-btn-ghost">View Services</Link>
            </div>
          </div>
          <div className="reveal reveal-delay-2" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { label: 'Phone', values: ['+91 98422 66332', '+91 422 2271458'], href: 'tel:+919842266332' },
              { label: 'Email', values: ['vasantha@vasanthasystems.net', 'sc@vasanthasystems.net'], href: 'mailto:vasantha@vasanthasystems.net' },
              { label: 'Address', values: ['159/2, Ondipudur, Coimbatore – 641016', 'Tamil Nadu, India'], href: null },
            ].map((item) => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '20px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#14B8A6', flexShrink: 0, marginTop: '4px' }} />
                <div>
                  <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', marginBottom: '6px' }}>{item.label}</p>
                  {item.values.map((v) => (
                    item.href
                      ? <a key={v} href={item.href} className="hover-contact-link" style={{ display: 'block' }}>{v}</a>
                      : <p key={v} style={{ color: 'rgba(255,255,255,0.65)', fontSize: '14px' }}>{v}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
