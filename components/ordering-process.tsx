'use client'

import { MessageCircle, Upload, Package, Zap, CheckCircle, Truck } from 'lucide-react'

export default function OrderingProcess() {
  const steps = [
    {
      number: '1',
      icon: MessageCircle,
      title: 'Konsultasi',
      description: 'Hubungi kami dan diskusikan kebutuhan kemasan Anda',
    },
    {
      number: '2',
      icon: Upload,
      title: 'Kirim Logo',
      description: 'Kirimkan file logo dan design untuk kami proses',
    },
    {
      number: '3',
      icon: Package,
      title: 'Pilih Produk',
      description: 'Tentukan jenis dan spesifikasi kemasan yang diinginkan',
    },
    {
      number: '4',
      icon: Zap,
      title: 'Produksi',
      description: 'Tim kami mulai memproduksi kemasan sesuai pesanan',
    },
    {
      number: '5',
      icon: CheckCircle,
      title: 'Quality Control',
      description: 'Proses QC ketat untuk memastikan kualitas terbaik',
    },
    {
      number: '6',
      icon: Truck,
      title: 'Pengiriman',
      description: 'Pengiriman aman ke alamat Anda',
    },
  ]

  return (
    <section id="proses" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Cara Pemesanan
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Proses pemesanan yang mudah dan transparan untuk kenyamanan Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={i} className="relative">
                {/* Connector Line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-[50%] w-full h-0.5 bg-gradient-to-r from-primary to-accent -z-10" />
                )}

                <div className="bg-secondary rounded-xl p-8 text-center hover:shadow-lg transition-all">
                  {/* Step Number */}
                  <div className="w-16 h-16 mx-auto mb-6 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <Icon className="w-8 h-8 text-primary mx-auto mb-4" />

                  {/* Content */}
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Estimated Timeline */}
        <div className="mt-16 bg-secondary rounded-xl p-8 max-w-3xl mx-auto border-l-4 border-primary">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Estimasi Waktu Proses
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Konsultasi & Design</p>
              <p className="text-2xl font-bold text-primary">1-2 hari</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Produksi</p>
              <p className="text-2xl font-bold text-primary">5-10 hari</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">QC & Pengiriman</p>
              <p className="text-2xl font-bold text-primary">2-3 hari</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            * Estimasi waktu dapat berubah tergantung volume pesanan dan kompleksitas desain
          </p>
        </div>
      </div>
    </section>
  )
}
