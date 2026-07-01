'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Portfolio() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const portfolioItems = [
    {
      id: 1,
      brand: 'Hijab Premium',
      image: '/hijabqa.png',
      description: 'Kemasan custom untuk branded hjab dengan design modern',
    },
    {
      id: 2,
      brand: 'Food & Beverage Brand',
      image: '/kokola.png',
      description: 'Packaging lengkap untuk produk makanan ',
    },
    {
      id: 3,
      brand: 'Minuman',
      image: '/kopken.png',
      description: 'Packaging lengkap untuk produk minuman',
    },
    {
      id: 4,
      brand: 'sepatu',
      image: '/sepatu.png',
      description: 'Solusi kemasan custom untuk sepatu',
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % portfolioItems.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? portfolioItems.length - 1 : prev - 1
    )
  }

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Portfolio Kami
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Lihat hasil karya dan kepuasan klien kami
          </p>
        </div>

        {/* Carousel */}
        <div className="relative bg-background rounded-2xl overflow-hidden shadow-xl">
          <div className="relative h-96 md:h-96">
            {portfolioItems.map((item, i) => (
              <div
                key={item.id}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  i === currentSlide ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.brand}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <h3 className="text-2xl font-bold mb-2">{item.brand}</h3>
                    <p className="text-sm text-gray-200">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all"
          >
            <ChevronLeft size={24} className="text-primary" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all"
          >
            <ChevronRight size={24} className="text-primary" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {portfolioItems.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === currentSlide
                    ? 'bg-white w-8'
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {portfolioItems.map((item, i) => (
            <div
              key={item.id}
              onClick={() => setCurrentSlide(i)}
              className={`relative h-32 rounded-lg overflow-hidden cursor-pointer transition-all hover:shadow-lg ${
                i === currentSlide ? 'ring-2 ring-primary' : ''
              }`}
            >
              <img
                src={item.image}
                alt={item.brand}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/20 hover:bg-black/0 transition-colors" />
            </div>
          ))}
        </div>

        {/* Customer Logos */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-8">Dipercaya oleh</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center opacity-60 hover:opacity-100 transition-opacity">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-12 bg-muted rounded-lg flex items-center justify-center font-semibold text-foreground/70"
              >
                Brand {i}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
