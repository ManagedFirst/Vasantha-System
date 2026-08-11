export function VideoSection() {
  return (
    <section className="section" style={{ background: 'white' }}>
      <div className="container-inner">
        <div className="reveal" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: '#14B8A6' }} />
          <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#14B8A6' }}>See Us In Action</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px', marginBottom: '3rem' }}>
          <h2 className="reveal" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: '#1E293B', lineHeight: 1.1, maxWidth: '480px' }}>
            Inside Vasantha Advanced Systems
          </h2>
          <p className="reveal reveal-delay-1" style={{ color: '#475569', maxWidth: '340px', lineHeight: 1.7 }}>
            A look inside our facility — our people, our processes, and our commitment to precision EMS.
          </p>
        </div>
        <div className="reveal reveal-delay-2" style={{ borderRadius: '24px', overflow: 'hidden', border: '2px solid #E2E8F0', boxShadow: '0 20px 60px rgba(0,0,0,0.1)', aspectRatio: '16/9' }}>
          <iframe
            src="https://www.youtube.com/embed/r4KgLQwP-1M"
            title="Vasantha Advanced Systems"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
        </div>
      </div>
    </section>
  )
}
