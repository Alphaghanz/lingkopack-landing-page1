'use client'

import { Award, Users, Zap, Target } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Fokus Kualitas',
      description: 'Kami berkomitmen menghasilkan produk berkualitas tinggi dengan standar internasional',
    },
    {
      icon: Zap,
      title: 'Cepat & Efisien',
      description: 'Proses produksi yang teroptimasi untuk pengiriman tepat waktu',
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Kepuasan pelanggan adalah prioritas utama kami',
    },
    {
      icon: Award,
      title: 'Inovasi',
      description: 'Terus berinovasi untuk memberikan solusi terbaik',
    },
  ]

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-foreground mb-4">Tentang LingkoPack</h1>
        <p className="text-xl text-muted-foreground">
          Solusi packaging dan sablon plastik terpercaya untuk UMKM dan industri di Indonesia
        </p>
      </div>

      {/* Company Overview */}
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-8 mb-12 border border-primary/20">
        <h2 className="text-2xl font-bold text-foreground mb-4">Profil Perusahaan</h2>
        <p className="text-foreground leading-relaxed mb-4">
          LingkoPack adalah perusahaan yang bergerak di bidang produksi kemasan plastik dan layanan sablon dengan teknologi terkini. Kami melayani berbagai kebutuhan kemasan untuk UMKM, brand lokal, industri F&B, dan berbagai sektor lainnya.
        </p>
        <p className="text-foreground leading-relaxed">
          Dengan pengalaman lebih dari 10 tahun di industri ini, kami memahami kebutuhan pasar dan selalu siap memberikan solusi inovatif dengan harga yang kompetitif.
        </p>
      </div>

      {/* Vision & Mission */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-xl font-bold text-primary mb-3">Visi</h3>
          <p className="text-foreground">
            Menjadi perusahaan packaging terkemuka di Indonesia yang menyediakan solusi kemasan berkualitas tinggi dengan harga kompetitif untuk mendukung pertumbuhan bisnis UMKM dan industri.
          </p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-xl font-bold text-primary mb-3">Misi</h3>
          <p className="text-foreground">
            Memberikan layanan packaging terbaik dengan fokus pada kualitas, inovasi, dan kepuasan pelanggan. Kami berkomitmen untuk mendampingi setiap klien dalam mencapai kesuksesan bisnis mereka.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-8">Nilai-Nilai Kami</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value) => {
            const Icon = value.icon
            return (
              <div key={value.title} className="bg-card border border-border rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Capabilities */}
      <div className="bg-card border border-border rounded-xl p-8 mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">Kemampuan & Layanan</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-primary mb-3">Produksi</h3>
            <ul className="space-y-2 text-foreground">
              <li>✓ Kemasan plastik berbagai jenis (Zipper, Ziplock, Standing Pouch, Cup, Tas)</li>
              <li>✓ Kapasitas produksi hingga 100 juta unit per tahun</li>
              <li>✓ Standar food grade dan aman untuk produk</li>
              <li>✓ Quality control ketat di setiap tahap</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-primary mb-3">Sablon & Cetak</h3>
            <ul className="space-y-2 text-foreground">
              <li>✓ Sablon simpel 1-2 warna</li>
              <li>✓ Multi color printing</li>
              <li>✓ Full color digital printing</li>
              <li>✓ Emboss dan finishing premium</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-primary mb-3">Kustomisasi</h3>
            <ul className="space-y-2 text-foreground">
              <li>✓ Desain custom sesuai kebutuhan</li>
              <li>✓ Ukuran dan bentuk custom</li>
              <li>✓ Warna khusus Pantone</li>
              <li>✓ Konsultasi desain gratis</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-primary mb-3">Pengiriman</h3>
            <ul className="space-y-2 text-foreground">
              <li>✓ Pengiriman seluruh Indonesia</li>
              <li>✓ Lead time 5-10 hari kerja</li>
              <li>✓ Packaging aman dan rapi</li>
              <li>✓ Tracking pengiriman real-time</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        <div className="bg-card border border-border rounded-xl p-6 text-center">
          <p className="text-4xl font-bold text-primary mb-2">10+</p>
          <p className="text-foreground font-semibold">Tahun Pengalaman</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-6 text-center">
          <p className="text-4xl font-bold text-primary mb-2">500+</p>
          <p className="text-foreground font-semibold">Klien Puas</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-6 text-center">
          <p className="text-4xl font-bold text-primary mb-2">100M+</p>
          <p className="text-foreground font-semibold">Unit Produksi/Tahun</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-6 text-center">
          <p className="text-4xl font-bold text-primary mb-2">24/7</p>
          <p className="text-foreground font-semibold">Customer Support</p>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-primary text-white rounded-xl p-8 text-center">
        <h2 className="text-2xl font-bold mb-2">Tertarik Bekerja Sama?</h2>
        <p className="mb-6">Hubungi tim kami untuk konsultasi dan penawaran khusus</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="https://wa.me/628123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-primary font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Chat WhatsApp
          </a>
          <a
            href="/dashboard/kontak"
            className="border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
          >
            Hubungi Kami
          </a>
        </div>
      </div>
    </div>
  )
}
