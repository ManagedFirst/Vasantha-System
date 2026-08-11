'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'

const serviceOptions = [
  'PCB Assembly',
  'Box Building',
  'Coil Assemblies',
  'Wiring Harness Assemblies',
  'Other',
]

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export function ContactForm() {
  const [state, setState] = useState<FormState>('idle')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  })

  const inputClass =
    'w-full px-4 py-3 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2'

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState('submitting')
    // Integrate with Brevo / email API here
    await new Promise((r) => setTimeout(r, 1200))
    setState('success')
  }

  if (state === 'success') {
    return (
      <div className="text-center py-12">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ background: 'var(--color-accent-light)' }}
        >
          <Send size={22} style={{ color: 'var(--color-accent)' }} />
        </div>
        <h3
          className="font-heading font-semibold text-lg mb-2"
          style={{ color: 'var(--color-text)' }}
        >
          Enquiry received
        </h3>
        <p className="text-sm" style={{ color: 'var(--color-muted)' }}>
          Our team will respond within one business day.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-medium mb-1.5"
            style={{ color: 'var(--color-muted)' }}
          >
            Name <span style={{ color: 'var(--color-primary)' }}>*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={inputClass}
            style={{
              borderColor: 'var(--color-border)',
              background: 'var(--color-surface)',
              color: 'var(--color-text)',
            }}
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium mb-1.5"
            style={{ color: 'var(--color-muted)' }}
          >
            Email <span style={{ color: 'var(--color-primary)' }}>*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className={inputClass}
            style={{
              borderColor: 'var(--color-border)',
              background: 'var(--color-surface)',
              color: 'var(--color-text)',
            }}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-medium mb-1.5"
            style={{ color: 'var(--color-muted)' }}
          >
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 XXXXX XXXXX"
            className={inputClass}
            style={{
              borderColor: 'var(--color-border)',
              background: 'var(--color-surface)',
              color: 'var(--color-text)',
            }}
          />
        </div>
        <div>
          <label
            htmlFor="company"
            className="block text-xs font-medium mb-1.5"
            style={{ color: 'var(--color-muted)' }}
          >
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={formData.company}
            onChange={handleChange}
            placeholder="Your company name"
            className={inputClass}
            style={{
              borderColor: 'var(--color-border)',
              background: 'var(--color-surface)',
              color: 'var(--color-text)',
            }}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="service"
          className="block text-xs font-medium mb-1.5"
          style={{ color: 'var(--color-muted)' }}
        >
          Service Required
        </label>
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          className={inputClass}
          style={{
            borderColor: 'var(--color-border)',
            background: 'var(--color-surface)',
            color: formData.service ? 'var(--color-text)' : 'var(--color-subtle)',
          }}
        >
          <option value="">Select a service</option>
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-medium mb-1.5"
          style={{ color: 'var(--color-muted)' }}
        >
          Message <span style={{ color: 'var(--color-primary)' }}>*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Describe your manufacturing requirement..."
          className={inputClass}
          style={{
            borderColor: 'var(--color-border)',
            background: 'var(--color-surface)',
            color: 'var(--color-text)',
            resize: 'vertical',
          }}
        />
      </div>

      <button
        type="submit"
        disabled={state === 'submitting'}
        className="inline-flex items-center gap-2 font-semibold text-sm px-7 py-3.5 rounded-lg transition-all duration-200 disabled:opacity-60"
        style={{ background: 'var(--color-primary)', color: 'var(--color-white)' }}
      >
        {state === 'submitting' ? 'Sending...' : 'Send Enquiry'}
        <Send size={15} />
      </button>
    </form>
  )
}
