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

const newsLinks = [
  { label: 'News & Events', href: '/news-events' },
]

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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border' : 'bg-transparent'
    }`}>
      <div className="max-w-container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <Image src="/images/logo.png" alt="Vasantha Advanced Systems" width={36} height={36} className="object-contain" />
            <div className="leading-tight">
              <p className={`font-heading font-bold text-sm transition-colors ${scrolled ? 'text-text' : 'text-white'}`}>
                Vasantha Advanced Systems
              </p>
              <p className={`text-xs transition-colors ${scrolled ? 'text-muted' : 'text-white/60'}`}>
                connect with success
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="relative group">
                  <button className={`flex items-center gap-1 text-sm font-medium transition-colors whitespace-nowrap ${
                    scrolled ? 'text-muted hover:text-primary' : 'text-white/80 hover:text-white'
                  }`}>
                    {link.label}
                    <ChevronDown size={13} className="transition-transform group-hover:rotate-180" />
                  </button>
                  <div className="absolute top-full left-0 mt-3 bg-white rounded-xl shadow-xl border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 min-w-max">
                    {link.children.map((child) => (
                      <Link key={child.href} href={child.href}
                        className="block px-5 py-2.5 text-sm text-muted hover:text-primary hover:bg-surface transition-colors">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={link.label} href={link.href}
                  className={`text-sm font-medium transition-colors whitespace-nowrap ${
                    scrolled ? 'text-muted hover:text-primary' : 'text-white/80 hover:text-white'
                  }`}>
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden xl:block">
            <Link href="/contact"
              className="bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-primary-dark transition-colors whitespace-nowrap">
              Get a Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button className={`xl:hidden p-2 rounded-lg ${scrolled ? 'text-text' : 'text-white'}`}
            onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-border shadow-lg max-h-[80vh] overflow-y-auto">
          <nav className="max-w-container mx-auto px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <button
                    onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                    className="flex items-center justify-between w-full px-3 py-2.5 text-sm font-medium text-muted rounded-lg hover:bg-surface">
                    {link.label}
                    <ChevronDown size={13} className={`transition-transform ${openDropdown === link.label ? 'rotate-180' : ''}`} />
                  </button>
                  {openDropdown === link.label && (
                    <div className="ml-4 flex flex-col gap-1 mt-1">
                      {link.children.map((child) => (
                        <Link key={child.href} href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="px-3 py-2 text-sm text-muted hover:text-primary rounded-lg hover:bg-surface">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={link.label} href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium text-muted hover:text-primary rounded-lg hover:bg-surface">
                  {link.label}
                </Link>
              )
            )}
            <div className="pt-3 border-t border-border mt-2">
              <Link href="/contact" onClick={() => setMobileOpen(false)}
                className="block w-full text-center bg-primary text-white text-sm font-semibold px-5 py-3 rounded-lg hover:bg-primary-dark transition-colors">
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
