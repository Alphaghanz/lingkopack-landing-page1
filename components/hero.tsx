'use client'

import { ArrowRight, Check } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
                Cetak Kemasan Custom Berkualitas untuk Meningkatkan{' '}
                <span className="text-primary">Branding</span> Produk Anda
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                LingkoPack membantu UMKM dan berbagai brand menghadirkan kemasan premium melalui layanan custom packaging dan sablon plastik dengan hasil presisi, proses cepat, dan kualitas konsisten.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/6285190802069"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white rounded-xl hover:bg-blue-700 transition-all hover:shadow-lg font-semibold text-lg"
              >
                Pesan Sekarang <ArrowRight size={20} />
              </a>
              <a
                href="#produk"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-primary rounded-xl hover:bg-muted transition-all border border-primary font-semibold text-lg"
              >
                Lihat Produk <ArrowRight size={20} />
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-border">
              {[
                { label: 'Ribuan Pesanan', value: '5000+' },
                { label: 'UMKM & Brand', value: '1000+' },
                { label: 'Proses Cepat', value: '7-14 hari' },
                { label: 'QC Ketat', value: '100%' },
              ].map((stat, i) => (
                <div key={i} className="space-y-2">
                  <div className="text-2xl sm:text-3xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative h-96 lg:h-full rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent z-10" />
            <Image
              src="/logo2.png"
              alt="Custom packaging production"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
