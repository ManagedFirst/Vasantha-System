'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, ChevronDown } from 'lucide-react'

const aboutLinks = [
  { label: 'The Company', href: '/the-company' },
  { label: 'Supply Chain Management', href: '/about/supply-chain-management' },
  { label: 'Award', href: '/about/award' },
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

const newsLinks = [{ label: 'News & Events', href: '/news-events' }]

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About us', href: '/the-company', children: aboutLinks },
  { label: 'Services', href: '/services', children: serviceLinks },
  { label: 'R & D', href: '/r-d' },
  { label: 'Quality', href: '/quality' },
  { label: 'News', href: '/news-events', children: newsLinks },
  { label: 'Career', href: '/career' },
  { label: 'Contact Us', href: '/contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1280)
    checkDesktop()
    window.addEventListener('resize', checkDesktop)
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('resize', checkDesktop)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const navBg = scrolled
    ? 'rgba(255,255,255,0.97)'
    : 'transparent'
  const navBorder = scrolled ? '1px solid #E2E8F0' : 'none'
  const navShadow = scrolled ? '0 1px 20px rgba(0,0,0,0.08)' : 'none'
  const linkColor = scrolled ? '#475569' : 'rgba(255,255,255,0.8)'
  const linkHoverColor = scrolled ? '#005BAC' : '#ffffff'

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      background: navBg,
      borderBottom: navBorder,
      boxShadow: navShadow,
      transition: 'all 0.3s ease',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: isDesktop ? '80px' : '64px' }}>

          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
            <Image src="/images/logo.png" alt="Vasantha Advanced Systems" width={36} height={36} style={{ objectFit: 'contain' }} />
            <div>
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '14px', color: scrolled ? '#1E293B' : 'white', lineHeight: 1.2, margin: 0 }}>
                Vasantha Advanced Systems
              </p>
              <p style={{ fontSize: '11px', color: scrolled ? '#94A3B8' : 'rgba(255,255,255,0.55)', margin: 0 }}>
                connect with success
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          {isDesktop && (
            <nav style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label} style={{ position: 'relative' }}
                    onMouseEnter={() => setOpenDropdown(link.label)}
                    onMouseLeave={() => setOpenDropdown(null)}>
                    <button style={{
                      display: 'flex', alignItems: 'center', gap: '4px',
                      fontSize: '14px', fontWeight: 500, color: linkColor,
                      background: 'none', border: 'none', cursor: 'pointer',
                      fontFamily: 'var(--font-body)', whiteSpace: 'nowrap',
                      transition: 'color 0.2s',
                    }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = linkHoverColor)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = linkColor)}>
                      {link.label}
                      <ChevronDown size={13} style={{ transform: openDropdown === link.label ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                    </button>
                    {openDropdown === link.label && (
                      <div style={{
                        position: 'absolute', top: '100%', left: 0, marginTop: '8px',
                        background: 'white', borderRadius: '12px', minWidth: '220px',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                        border: '1px solid #E2E8F0', padding: '8px 0', zIndex: 100,
                      }}>
                        {link.children.map((child) => (
                          <Link key={child.href} href={child.href} style={{
                            display: 'block', padding: '10px 20px', fontSize: '14px',
                            color: '#475569', textDecoration: 'none', transition: 'all 0.15s',
                          }}
                            onMouseEnter={(e) => { e.currentTarget.style.color = '#005BAC'; e.currentTarget.style.background = '#F8FAFC' }}
                            onMouseLeave={(e) => { e.currentTarget.style.color = '#475569'; e.currentTarget.style.background = 'transparent' }}>
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link key={link.label} href={link.href} style={{
                    fontSize: '14px', fontWeight: 500, color: linkColor,
                    textDecoration: 'none', whiteSpace: 'nowrap', transition: 'color 0.2s',
                  }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = linkHoverColor)}
                    onMouseLeave={(e) => (e.currentTarget.style.color = linkColor)}>
                    {link.label}
                  </Link>
                )
              )}
            </nav>
          )}

          {/* Desktop CTA */}
          {isDesktop && (
            <Link href="/contact" style={{
              background: '#005BAC', color: 'white', fontSize: '14px', fontWeight: 600,
              padding: '10px 20px', borderRadius: '8px', textDecoration: 'none',
              fontFamily: 'var(--font-heading)', transition: 'background 0.2s',
              whiteSpace: 'nowrap',
            }}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#0F2752')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '#005BAC')}>
              Get a Quote
            </Link>
          )}

          {/* Mobile toggle */}
          {!isDesktop && (
            <button onClick={() => setMobileOpen(!mobileOpen)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', color: scrolled ? '#1E293B' : 'white' }}
              aria-label="Toggle menu">
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {!isDesktop && mobileOpen && (
        <div style={{ background: 'white', borderTop: '1px solid #E2E8F0', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', maxHeight: '80vh', overflowY: 'auto' }}>
          <nav style={{ maxWidth: '1280px', margin: '0 auto', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <button onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      width: '100%', padding: '10px 12px', fontSize: '14px', fontWeight: 500,
                      color: '#475569', background: 'none', border: 'none', cursor: 'pointer',
                      borderRadius: '8px', fontFamily: 'var(--font-body)',
                    }}>
                    {link.label}
                    <ChevronDown size={13} style={{ transform: openDropdown === link.label ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                  </button>
                  {openDropdown === link.label && (
                    <div style={{ marginLeft: '16px', display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '4px' }}>
                      {link.children.map((child) => (
                        <Link key={child.href} href={child.href} onClick={() => setMobileOpen(false)}
                          style={{ display: 'block', padding: '8px 12px', fontSize: '14px', color: '#475569', textDecoration: 'none', borderRadius: '6px' }}>
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
                  style={{ display: 'block', padding: '10px 12px', fontSize: '14px', fontWeight: 500, color: '#475569', textDecoration: 'none', borderRadius: '8px' }}>
                  {link.label}
                </Link>
              )
            )}
            <div style={{ paddingTop: '12px', borderTop: '1px solid #E2E8F0', marginTop: '8px' }}>
              <Link href="/contact" onClick={() => setMobileOpen(false)}
                style={{
                  display: 'block', textAlign: 'center', background: '#005BAC', color: 'white',
                  fontSize: '14px', fontWeight: 600, padding: '12px', borderRadius: '8px',
                  textDecoration: 'none', fontFamily: 'var(--font-heading)',
                }}>
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
