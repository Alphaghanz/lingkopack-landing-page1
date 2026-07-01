'use client'

import {
  Star,
  Clock,
  DollarSign,
  Palette,
  Users,
  Leaf,
} from 'lucide-react'

export default function WhyChoose() {
  const reasons = [
    {
      icon: Star,
      title: 'Berkualitas',
      description: 'Kemasan premium dengan hasil presisi dan material terbaik',
    },
    {
      icon: Clock,
      title: 'Tepat Waktu',
      description: 'Pengiriman tepat sesuai jadwal yang telah disepakati',
    },
    {
      icon: DollarSign,
      title: 'Harga Bersaing',
      description: 'Harga kompetitif tanpa mengorbankan kualitas produk',
    },
    {
      icon: Palette,
      title: 'Custom Design',
      description: 'Desain sesuai brand identity dan kebutuhan bisnis Anda',
    },
    {
      icon: Users,
      title: 'Tim Profesional',
      description: 'Tim berpengalaman siap memberikan solusi terbaik',
    },
    {
      icon: Leaf,
      title: 'Support UMKM',
      description: 'Kami mendukung pertumbuhan bisnis UMKM Indonesia',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Kenapa Memilih LingkoPack?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Kami menawarkan solusi kemasan terbaik dengan harga yang terjangkau
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, i) => {
            const Icon = reason.icon
            return (
              <div
                key={i}
                className="group p-8 bg-background rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-border"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
