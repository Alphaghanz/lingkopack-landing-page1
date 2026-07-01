'use client'

import { ArrowRight, Package, Printer } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Package,
      title: 'Packaging Lengkap',
      description: 'Kami menyediakan kemasan lengkap mulai dari design, produksi, hingga pengiriman',
      features: [
        'Desain custom sesuai brand Anda',
        'Material berkualitas premium',
        'Proses produksi cepat',
        'Quality control ketat',
        'Pengiriman aman',
      ],
      image: '/logo3.png',
    },
    {
      icon: Printer,
      title: 'Jasa Sablon Saja',
      description: 'Layanan sablon untuk kemasan plastik yang sudah Anda miliki',
      features: [
        'Sablon single color atau full color',
        'Presisi tinggi dan hasil sempurna',
        'Tidak luntur dan tahan lama',
        'Minimal order terjangkau',
        'Turnaround time cepat',
      ],
      image: '/logo2.png',
    },
  ]

  return (
    <section id="layanan" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Layanan Kami
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Solusi lengkap untuk kebutuhan kemasan dan sablon plastik Anda
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <div
                key={i}
                className="group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-card border border-border hover:border-primary"
              >
                <div className="relative h-64 overflow-hidden bg-muted">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                <div className="p-8 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground">{service.description}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground text-sm">
                      Fitur Unggulan:
                    </h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
