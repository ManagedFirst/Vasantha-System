'use client'
import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 30, suffix: '+', label: 'Years of EMS Experience' },
  { value: 160, suffix: 'K+ sq.ft', label: 'Manufacturing Facility' },
  { value: 3, suffix: '', label: 'Advanced Plants' },
  { value: 125, suffix: '+', label: 'Engineering & Operations Team' },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const duration = 2000
        const start = performance.now()
        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setCount(Math.floor(eased * target))
          if (progress < 1) requestAnimationFrame(step)
          else setCount(target)
        }
        requestAnimationFrame(step)
        observer.disconnect()
      }
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref} className="font-heading font-bold text-white" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', letterSpacing: '-0.03em' }}>
      {count}{suffix}
    </span>
  )
}

export function StatsSection() {
  return (
    <section className="relative overflow-hidden" style={{ background: 'var(--color-primary)' }}>
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      {/* Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-20" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)' }} />

      <div className="relative max-w-container mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <div key={stat.label} className={`text-center reveal reveal-delay-${i + 1}`}>
              <Counter target={stat.value} suffix={stat.suffix} />
              <p className="text-sm font-medium mt-2" style={{ color: 'rgba(255,255,255,0.7)' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
