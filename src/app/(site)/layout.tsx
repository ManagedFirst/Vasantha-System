import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ScrollRevealInit } from '@/components/ui/ScrollRevealInit'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollRevealInit />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}
