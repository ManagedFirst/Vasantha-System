import Link from 'next/link'
import Image from 'next/image'

export function CompanyOverview() {
  return (
    <section className="section" style={{ background: '#F8FAFC' }}>
      <div className="container-inner">
        <div className="reveal" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: '#14B8A6' }} />
          <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#14B8A6' }}>About Us</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'center', marginBottom: '5rem' }}>
          <div>
            <h2 className="reveal" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: '#1E293B', lineHeight: 1.1, marginBottom: '1.5rem' }}>
              A Trusted EMS Partner<br /><span style={{ color: '#005BAC' }}>Since 1995</span>
            </h2>
            <p className="reveal reveal-delay-1" style={{ color: '#475569', lineHeight: 1.8, marginBottom: '1rem' }}>
              Vasantha Advanced Systems is an ISO 9001:2015 and IATF 16949:2016 certified Electronics Manufacturing Services company based in Coimbatore, Tamil Nadu, India.
            </p>
            <p className="reveal reveal-delay-2" style={{ color: '#475569', lineHeight: 1.8, marginBottom: '2rem' }}>
              Since 1995, we have built a reputation as a reliable manufacturing partner for national and international companies across automotive, aerospace, medical, defence, and industrial sectors.
            </p>
            <div className="reveal reveal-delay-3" style={{ background: '#005BAC', borderRadius: '16px', padding: '24px', borderLeft: '4px solid #14B8A6', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px' }}>
                <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '4rem', color: 'white', lineHeight: 1 }}>30</span>
                <div>
                  <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'white', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Years of Excellence</p>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', marginTop: '4px' }}>Trust, Quality &amp; Partnership</p>
                </div>
              </div>
            </div>
            <Link href="/the-company" className="reveal reveal-delay-4 hover-btn-outline">
              Our Story →
            </Link>
          </div>
          <div className="reveal reveal-delay-2">
            <div className="img-zoom-wrap" style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid #E2E8F0', aspectRatio: '4/3', position: 'relative' }}>
              <Image src="/images/reception.png" alt="Vasantha headquarters reception" fill style={{ objectFit: 'cover' }} />
            </div>
          </div>
        </div>

        <div className="reveal" style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', height: '400px' }}>
          <Image src="/images/team-30years.png" alt="Vasantha team 30 years" fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.45) 55%, rgba(10,22,40,0.1) 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', padding: '0 3rem' }}>
            <div style={{ maxWidth: '480px' }}>
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'white', fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', marginBottom: '12px' }}>
                Built by People Who Take Pride in Precision
              </p>
              <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>
                Thanks to our valued customers, suppliers, and dedicated team — 30 years of EMS and Box Build excellence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
