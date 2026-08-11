import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar, Tag } from 'lucide-react'
import { newsItems } from '@/lib/data/newsData'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = newsItems.find((n) => n.slug === slug)
  if (!item) return {}
  return { title: item.title, description: item.excerpt }
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params
  const item = newsItems.find((n) => n.slug === slug)
  if (!item) notFound()

  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <Link href="/news-events"
            className="inline-flex items-center gap-2 text-sm mb-6 transition-colors"
            style={{ color: 'rgba(255,255,255,0.5)' }}>
            <ArrowLeft size={14} /> Back to News &amp; Events
          </Link>
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-white/15 text-white">
              <Tag size={10} /> {item.category}
            </span>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
              <Calendar size={12} /> {item.date}
            </div>
          </div>
          <h1 className="font-heading font-bold text-white max-w-3xl" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
            {item.title}
          </h1>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            {item.body.split('\n\n').map((para, i) => (
              <p key={i} className="text-base leading-relaxed mb-5" style={{ color: 'var(--color-muted)' }}>
                {para}
              </p>
            ))}
            <div className="mt-10 pt-8 border-t flex items-center justify-between" style={{ borderColor: 'var(--color-border)' }}>
              <Link href="/news-events"
                className="inline-flex items-center gap-2 text-sm font-medium"
                style={{ color: 'var(--color-primary)' }}>
                <ArrowLeft size={15} /> All News &amp; Events
              </Link>
              <Link href="/contact"
                className="inline-flex items-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-lg"
                style={{ background: 'var(--color-primary)', color: 'white' }}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
