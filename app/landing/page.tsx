'use client'

import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import About from '@/components/about'
import WhyChoose from '@/components/why-choose'
import Services from '@/components/services'
import Products from '@/components/products'
import OrderingProcess from '@/components/ordering-process'
import Portfolio from '@/components/portfolio'
import Testimonials from '@/components/testimonials'
import FAQ from '@/components/faq'
import CTABanner from '@/components/cta-banner'
import Contact from '@/components/contact'
import Footer from '@/components/footer'
import FloatingWhatsApp from '@/components/floating-whatsapp'
import BackToTop from '@/components/back-to-top'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <WhyChoose />
      <Services />
      <Products />
      <OrderingProcess />
      <Portfolio />
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
      <BackToTop />
    </main>
  )
}
