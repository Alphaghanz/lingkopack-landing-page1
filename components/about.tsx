'use client'

import { Award, Zap, ShieldCheck, TrendingUp } from 'lucide-react'
import Image from 'next/image'

export default function About() {
  const values = [
    {
      icon: Award,
      title: 'Berpengalaman',
      description: 'Pengalaman bertahun-tahun dalam industri kemasan',
    },
    {
      icon: Zap,
      title: 'Custom Flexible',
      description: 'Desain sesuai kebutuhan dan budget Anda',
    },
    {
      icon: TrendingUp,
      title: 'Fast Production',
      description: 'Proses produksi cepat tanpa mengorbankan kualitas',
    },
    {
      icon: ShieldCheck,
      title: 'Premium Quality',
      description: 'Material berkualitas tinggi dengan hasil presisi',
    },
    {
      icon: Award,
      title: 'QC Ketat',
      description: 'Quality control di setiap tahap produksi',
    },
    {
      icon: TrendingUp,
      title: 'Harga Kompetitif',
      description: 'Harga terjangkau dengan kualitas terbaik',
    },
  ]

  return (
    <section id="tentang" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Tentang LingkoPack
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Kami adalah mitra terpercaya untuk kebutuhan kemasan premium dan sablon plastik berkualitas tinggi
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop"
              alt="LingkoPack production facility"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-foreground">
              Komitmen Kami pada Kualitas & Inovasi
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              LingkoPack berdiri dengan misi menghadirkan solusi kemasan terbaik yang terjangkau untuk semua skala bisnis. Dengan tim profesional dan teknologi modern, kami siap mewujudkan visi branding Anda.
            </p>
            <div className="space-y-3">
              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 mt-1">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Lokasi Strategis</h4>
                  <p className="text-muted-foreground">Berlokasi di Surabaya, mudah diakses dari seluruh Jawa</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 mt-1">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Layanan Konsultasi Gratis</h4>
                  <p className="text-muted-foreground">Tim kami siap membantu Anda dari awal hingga akhir</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 mt-1">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Pengiriman Aman</h4>
                  <p className="text-muted-foreground">Kemasan aman sampai ke tangan Anda</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, i) => {
            const Icon = value.icon
            return (
              <div
                key={i}
                className="p-6 bg-secondary rounded-xl hover:shadow-lg transition-all hover:scale-105 duration-300"
              >
                <Icon className="w-8 h-8 text-primary mb-4" />
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  {value.title}
                </h4>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
