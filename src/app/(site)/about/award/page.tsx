import type { Metadata } from 'next'
import Image from 'next/image'
import { Trophy, Star } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Awards & Recognition',
  description: 'Vasantha Advanced Systems — recipient of multiple awards for quality, delivery, and manufacturing excellence from customers and industry bodies.',
}

const awards = [
  {
    title: 'India SME 100 Award',
    body: 'India SME Forum',
    date: '9 August 2018',
    detail: 'Adjudged and ranked among the Top SMEs in India. Award presented by the Minister of State for MSME (IC), Govt. of India — Shri. Giriraj Singh — at New Delhi.',
  },
  {
    title: 'ELGI Certificate of Appreciation',
    body: 'ELGI Equipments Limited',
    date: 'Ongoing',
    detail: 'Certificate of Appreciation from ELGI Equipments Limited for supplier excellence and quality manufacturing performance.',
  },
  {
    title: 'TUV Nord ISO 9001:2015 Certification',
    body: 'TUV Nord',
    date: 'Current',
    detail: 'ISO 9001:2015 Quality Management System certification — demonstrating commitment to consistent quality and customer satisfaction.',
  },
  {
    title: 'TUV Nord IATF 16949:2016 Certification',
    body: 'TUV Nord',
    date: 'Current',
    detail: 'IATF 16949:2016 Automotive Quality Management System certification — meeting the most demanding quality requirements in the automotive sector.',
  },
  {
    title: 'Customer Quality Awards',
    body: 'Multiple Customers',
    date: 'Ongoing',
    detail: 'Recipient of multiple awards from customers for quality and on-time delivery, recognising our commitment to manufacturing and supplier excellence.',
  },
]

export default function AwardPage() {
  return (
    <>
      <section className="pt-32 pb-16" style={{ background: 'var(--color-dark)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-accent)' }}>Recognition</p>
          <h1 className="font-heading font-bold text-white max-w-3xl" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Awards &amp; Recognition
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl leading-relaxed">
            Recognised by customers, industry bodies, and certification agencies for our commitment to manufacturing excellence, quality, and reliable delivery.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Awards image */}
            <div>
              <div className="rounded-2xl overflow-hidden border mb-5" style={{ borderColor: 'var(--color-border)' }}>
                <Image
                  src="/images/awards-collage.png"
                  alt="Vasantha Advanced Systems awards and certifications"
                  width={600}
                  height={450}
                  className="w-full object-cover"
                />
              </div>
              <div className="rounded-xl p-6 border" style={{ background: 'var(--color-primary)', borderColor: 'var(--color-primary-dark)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <Star size={18} className="text-white" />
                  <h3 className="font-heading font-semibold text-white text-sm">Our Quality Commitment</h3>
                </div>
                <p className="text-white/80 text-sm leading-relaxed">
                  Every award reflects the dedication of our entire team — from engineers to operators — to maintaining the highest standards of quality and delivery in electronics manufacturing.
                </p>
              </div>
            </div>

            {/* Awards list */}
            <div className="space-y-4">
              {awards.map((award) => (
                <div key={award.title} className="rounded-xl p-6 border" style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'var(--color-primary-light)' }}>
                      <Trophy size={17} style={{ color: 'var(--color-primary)' }} />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-sm mb-1" style={{ color: 'var(--color-text)' }}>{award.title}</h3>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-medium px-2.5 py-0.5 rounded-full" style={{ background: 'var(--color-accent-light)', color: 'var(--color-accent)' }}>
                          {award.body}
                        </span>
                        <span className="text-xs" style={{ color: 'var(--color-subtle)' }}>{award.date}</span>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{award.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
