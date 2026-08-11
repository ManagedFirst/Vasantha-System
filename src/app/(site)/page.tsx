import type { Metadata } from 'next'
import { HeroSection } from '@/components/sections/HeroSection'
import { TrustStrip } from '@/components/sections/TrustStrip'
import { CompanyOverview } from '@/components/sections/CompanyOverview'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { IndustriesSection } from '@/components/sections/IndustriesSection'
import { WhyChooseUs } from '@/components/sections/WhyChooseUs'
import { CapabilitiesSection } from '@/components/sections/CapabilitiesSection'
import { StatsSection } from '@/components/sections/StatsSection'
import { VideoSection } from '@/components/sections/VideoSection'
import { ContactCTA } from '@/components/sections/ContactCTA'

export const metadata: Metadata = {
  title: 'Vasantha Advanced Systems — EMS Company in India',
  description: 'ISO 9001:2015 and IATF 16949:2016 certified Electronics Manufacturing Services. PCB Assembly, Box Build, Coil Winding, Wiring Harness — Coimbatore, India.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <CompanyOverview />
      <ServicesSection />
      <IndustriesSection />
      <WhyChooseUs />
      <CapabilitiesSection />
      <StatsSection />
      <VideoSection />
      <ContactCTA />
    </>
  )
}
