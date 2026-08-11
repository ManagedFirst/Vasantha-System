'use client'

import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Phone, Mail } from 'lucide-react'

// lucide-react 1.0 removed all brand/logo icons (Facebook, Twitter, Instagram,
// LinkedIn, YouTube, etc.) — see https://lucide.dev/guide/react/migration
// so we use small inline SVGs for these instead of importing them.
function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.446-2.136 2.94v5.666H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 11.001-4.124 2.062 2.062 0 01-.001 4.124zM7.114 20.452H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}
function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}
function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  )
}
function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  )
}
function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const aboutLinks = [
  { label: 'The Company', href: '/the-company' },
  { label: 'Supply Chain Management', href: '/about/supply-chain-management' },
  { label: 'Award', href: '/about/award' },
  { label: 'R & D', href: '/r-d' },
  { label: 'Quality', href: '/quality' },
  { label: 'Career', href: '/career' },
  { label: 'News & Events', href: '/news-events' },
]

const serviceLinks = [
  { label: 'PCB Assembly – EMS', href: '/services/pcb-assembly' },
  { label: 'Box Building', href: '/services/box-building' },
  { label: 'Coil Assemblies', href: '/services/coil-assemblies' },
  { label: 'Wiring Harness Assemblies', href: '/services/wiring-harness' },
  { label: 'Products for Indian Railways', href: '/services/products-for-indian-railways' },
  { label: 'Automation Technology', href: '/services/automation-technology' },
  { label: 'Automobile Products', href: '/services/automobile-products' },
]

const socialLinks = [
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://www.linkedin.com/company/vasantha-advanced-systems' },
  { icon: YoutubeIcon, label: 'YouTube', href: 'https://www.youtube.com/@vasanthaadvancedsystems' },
  { icon: FacebookIcon, label: 'Facebook', href: 'https://www.facebook.com/vasanthaadvancedsystems' },
  { icon: InstagramIcon, label: 'Instagram', href: 'https://www.instagram.com/vasanthaadvancedsystems' },
  { icon: TwitterIcon, label: 'Twitter', href: 'https://twitter.com/vasanthasystems' },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: 'var(--color-dark)' }}>
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative max-w-container mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <Image src="/images/logo-pvt-ltd.jpg" alt="Vasantha Advanced Systems Private Limited" width={180} height={60} className="object-contain brightness-110" />
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              ISO 9001:2015 and IATF 16949:2016 certified Electronics Manufacturing Services. Trusted by national and international OEMs since 1995.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg flex items-center justify-center border transition-all duration-200 hover:-translate-y-0.5"
                    style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.1)' }}
                    onMouseEnter={(e) => {
                      ;(e.currentTarget as HTMLElement).style.background = 'var(--color-primary)'
                      ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--color-primary)'
                    }}
                    onMouseLeave={(e) => {
                      ;(e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'
                      ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'
                    }}
                  >
                    <Icon width={15} height={15} className="text-white/60" />
                  </a>
                )
              })}
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919842266332"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200"
              style={{ background: '#25D366', color: 'white' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>

          {/* About */}
          <div>
            <h3 className="font-heading font-semibold text-xs tracking-widest text-white/70 uppercase mb-5">Company</h3>
            <ul className="flex flex-col gap-3">
              {aboutLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-accent transition-colors duration-200">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-xs tracking-widest text-white/70 uppercase mb-5">Services</h3>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-accent transition-colors duration-200">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-xs tracking-widest text-white/70 uppercase mb-5">Contact</h3>
            <ul className="flex flex-col gap-5">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-white/50 leading-relaxed">
                  159/2, Sivalingapuram, Textool East<br />
                  Thippe Gounder Street, Ondipudur<br />
                  Coimbatore – 641016, Tamil Nadu, India
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={14} className="text-accent shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+919842266332" className="text-sm text-white/50 hover:text-accent transition-colors">+91 98422 66332</a>
                  <a href="tel:+914222271458" className="text-sm text-white/50 hover:text-accent transition-colors">+91 422 2271458</a>
                  <a href="tel:+914222271468" className="text-sm text-white/50 hover:text-accent transition-colors">+91 422 2271468</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={14} className="text-accent shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href="mailto:vasantha@vasanthasystems.net" className="text-sm text-white/50 hover:text-accent transition-colors break-all">vasantha@vasanthasystems.net</a>
                  <a href="mailto:sc@vasanthasystems.net" className="text-sm text-white/50 hover:text-accent transition-colors break-all">sc@vasanthasystems.net</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            &copy; {new Date().getFullYear()} Vasantha Advanced Systems Private Limited. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Established 1995 &middot; Coimbatore, Tamil Nadu, India
          </p>
        </div>
      </div>
    </footer>
  )
}