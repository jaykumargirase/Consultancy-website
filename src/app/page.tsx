import Hero from '@/components/home/Hero'
import TrustedBy from '@/components/home/TrustedBy'
import Services from '@/components/home/Services'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import Industries from '@/components/home/Industries'
import Process from '@/components/home/Process'
import Testimonials from '@/components/home/Testimonials'
import CaseStudies from '@/components/home/CaseStudies'
import TechStack from '@/components/home/TechStack'
import Stats from '@/components/home/Stats'
import FAQ from '@/components/home/FAQ'
import ContactSection from '@/components/home/ContactSection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Services />
      <WhyChooseUs />
      <Industries />
      <Process />
      <Testimonials />
      <CaseStudies />
      <TechStack />
      <Stats />
      <FAQ />
      <ContactSection />
    </>
  )
}
