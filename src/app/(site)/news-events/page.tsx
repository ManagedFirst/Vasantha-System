import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Calendar, Tag } from 'lucide-react'
import { newsItems } from '@/lib/data/newsData'

export const metadata: Metadata = {
  title: 'News & Events',
  description: 'Latest news, events, exhibitions, and employee welfare activities at Vasantha Advanced Systems.',
}

const categoryColors: Record<string, string> = {
  'Award': 'var(--color-accent)',
  'Exhibition': 'var(--color-primary)',
  'Employee Development': '#8B5CF6',
  'Employee Welfare': '#059669',
}

export default function NewsEventsPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>Latest</p>
          <h1 className="font-heading font-bold text-white max-w-3xl" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            News &amp; Events
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl leading-relaxed">
            Updates on exhibitions, industry recognition, employee welfare programmes, and company milestones.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsItems.map((item) => (
              <Link key={item.slug} href={`/news-events/${item.slug}`}
                className="group rounded-xl border overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                <div className="p-6 flex-1">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full text-white"
                      style={{ background: categoryColors[item.category] ?? 'var(--color-primary)' }}>
                      <Tag size={10} />
                      {item.category}
                    </span>
                  </div>
                  <h2 className="font-heading font-bold text-base mb-3 group-hover:text-primary transition-colors" style={{ color: 'var(--color-text)' }}>
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-muted)' }}>
                    {item.excerpt}
                  </p>
                </div>
                <div className="px-6 pb-5 flex items-center justify-between border-t pt-4" style={{ borderColor: 'var(--color-border)' }}>
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--color-subtle)' }}>
                    <Calendar size={12} />
                    {item.date}
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--color-primary)' }}>
                    Read more <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
