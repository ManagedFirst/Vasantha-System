export function VideoSection() {
  return (
    <section className="section" style={{ background: 'var(--color-card)' }}>
      <div className="max-w-container mx-auto px-6 lg:px-8">
        <div className="reveal flex items-center gap-3 mb-4">
          <div className="w-8 h-px" style={{ background: 'var(--color-accent)' }} />
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--color-accent)' }}>See Us In Action</p>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <h2 className="reveal font-heading font-bold" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: 'var(--color-text)', maxWidth: '480px', lineHeight: 1.1 }}>
            Inside Vasantha Advanced Systems
          </h2>
          <p className="reveal reveal-delay-1 text-base max-w-sm" style={{ color: 'var(--color-muted)' }}>
            A look inside our facility — our people, our processes, and our commitment to precision EMS.
          </p>
        </div>

        <div className="reveal reveal-delay-2">
          {/* Decorative frame */}
          <div className="relative rounded-3xl overflow-hidden border-2 shadow-2xl" style={{ borderColor: 'var(--color-border)', background: 'var(--color-dark)' }}>
            <div style={{ aspectRatio: '16/9' }}>
              <iframe
                src="https://www.youtube.com/embed/r4KgLQwP-1M"
                title="Vasantha Advanced Systems — Company Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
