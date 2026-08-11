'use client'
import { useEffect, useRef, useState } from 'react'

const stats = [
  { target: 30, suffix: '+', label: 'Years of EMS Experience' },
  { target: 160, suffix: 'K+ sq.ft', label: 'Manufacturing Facility' },
  { target: 3, suffix: '', label: 'Advanced Plants' },
  { target: 125, suffix: '+', label: 'Engineering & Operations Team' },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const duration = 2000
        const startTime = performance.now()
        const step = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setCount(Math.floor(eased * target))
          if (progress < 1) requestAnimationFrame(step)
          else setCount(target)
        }
        requestAnimationFrame(step)
        observer.disconnect()
      }
    }, { threshold: 0.3 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return (
    <div ref={ref} style={{ textAlign: 'center' }}>
      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', color: 'white', letterSpacing: '-0.03em' }}>
        {count}{suffix}
      </span>
    </div>
  )
}

export function StatsSection() {
  return (
    <section style={{ background: '#005BAC', position: 'relative', overflow: 'hidden' }}>
      <div className="bg-grid" style={{ position: 'absolute', inset: 0, opacity: 0.2 }} />
      <div className="container-inner" style={{ position: 'relative', padding: '5rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '3rem' }}>
          {stats.map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <Counter target={stat.target} suffix={stat.suffix} />
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', fontWeight: 500, marginTop: '8px' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
