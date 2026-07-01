'use client'

import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Budi Santoso',
      company: 'Coffee Shop Premium',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      content:
        'LingkoPack memberikan solusi packaging yang sempurna untuk brand kami. Tim profesional dan hasil yang memuaskan!',
      rating: 5,
    },
    {
      id: 2,
      name: 'Siti Nurhaliza',
      company: 'Fashion Retail Online',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      content:
        'Harga kompetitif dengan kualitas yang tidak mengecewakan. Pengiriman tepat waktu sesuai jadwal yang dijanjikan.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Rudi Hermawan',
      company: 'UMKM Makanan',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      content:
        'Sebagai UMKM, kami sangat terbantu dengan layanan custom packaging dari LingkoPack. Recommended!',
      rating: 5,
    },
    {
      id: 4,
      name: 'Dewi Lestari',
      company: 'Brand F&B Lokal',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      content:
        'Pelayanan customer service sangat responsif dan membantu. Design yang kami inginkan bisa diwujudkan dengan sempurna.',
      rating: 5,
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Testimoni Klien
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Kepuasan klien adalah prioritas utama kami
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-secondary rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-6 leading-relaxed">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
