import HeroSection from '@/features/home/components/HeroSection'
import StatsSection from '@/features/home/components/StatsSection'
import WhyUseSection from '@/features/home/components/WhyUseSection'
import FeaturesSection from '@/features/home/components/FeaturesSection'
import PricingSection from '@/features/home/components/PricingSection'
import ClosingCta from '@/features/home/components/ClosingCta'

// Sections render top to bottom. To add, remove or reorder a section,
// change this list only; each section owns its own layout and spacing.
export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center bg-base-100 text-base-content px-6">
      <HeroSection />
      <StatsSection />
      <WhyUseSection />
      <FeaturesSection />
      <PricingSection />
      <ClosingCta />
    </main>
  )
}
