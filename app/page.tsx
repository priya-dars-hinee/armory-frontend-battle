import { Header } from '@/components/armory/header'
import { Hero } from '@/components/armory/hero'
import { Features } from '@/components/armory/features'
import { BuildLogic } from '@/components/armory/build-logic'
import { Solutions } from '@/components/armory/solutions'
import { LongTerm } from '@/components/armory/long-term'
import { Autonomy } from '@/components/armory/autonomy'
import { Pricing } from '@/components/armory/pricing'
import { Faq } from '@/components/armory/faq'
import { Cta } from '@/components/armory/cta'
import { Footer } from '@/components/armory/footer'

export default function Page() {
  return (
    <main className="bg-background">
      <Header />
      <Hero />
      <Features />
      <BuildLogic />
      <Solutions />
      <LongTerm />
      <Autonomy />
      <Pricing />
      <Faq />
      <Cta />
      <Footer />
    </main>
  )
}
