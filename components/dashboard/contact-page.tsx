'use client'

import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function ContactPage() {
  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-foreground mb-4">Hubungi Kami</h1>
        <p className="text-xl text-muted-foreground">
          Tim kami siap membantu Anda 24/7. Hubungi kami melalui berbagai saluran komunikasi
        </p>
      </div>

      {/* Contact Info */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Address */}
        <div className="bg-card border border-border rounded-xl p-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground mb-2">Alamat</h3>
              <p className="text-muted-foreground mb-2">Jl. Raya Surabaya No. 123</p>
              <p className="text-muted-foreground mb-2">Surabaya, Jawa Timur 60123</p>
              <p className="text-muted-foreground">Indonesia</p>
            </div>
          </div>
        </div>

        {/* Phone */}
        <div className="bg-card border border-border rounded-xl p-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground mb-2">Telepon</h3>
              <p className="text-muted-foreground mb-2">(+62) 31-1234-5678</p>
              <p className="text-muted-foreground">WhatsApp: +62 812-3456-7890</p>
            </div>
          </div>
        </div>

        {/* Email */}
        <div className="bg-card border border-border rounded-xl p-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground mb-2">Email</h3>
              <p className="text-muted-foreground mb-2">info@lingkopack.com</p>
              <p className="text-muted-foreground">sales@lingkopack.com</p>
            </div>
          </div>
        </div>

        {/* Operating Hours */}
        <div className="bg-card border border-border rounded-xl p-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground mb-2">Jam Operasional</h3>
              <p className="text-muted-foreground mb-1">Senin - Jumat: 08:00 - 17:00</p>
              <p className="text-muted-foreground">Sabtu: 08:00 - 13:00</p>
            </div>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="bg-card border border-border rounded-xl overflow-hidden mb-12 h-96">
        <div className="w-full h-full bg-gradient-to-br from-secondary to-secondary/50 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-primary/50 mx-auto mb-4" />
            <p className="text-muted-foreground">Lokasi di peta</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6">
        <a
          href="https://wa.me/628123456789"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-50 border-2 border-green-200 rounded-xl p-6 text-center hover:bg-green-100 transition-colors cursor-pointer"
        >
          <p className="text-4xl mb-3">💬</p>
          <h3 className="font-bold text-foreground mb-2">WhatsApp</h3>
          <p className="text-sm text-muted-foreground">Chat langsung dengan tim kami</p>
        </a>

        <a
          href="mailto:info@lingkopack.com"
          className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 text-center hover:bg-blue-100 transition-colors cursor-pointer"
        >
          <p className="text-4xl mb-3">📧</p>
          <h3 className="font-bold text-foreground mb-2">Email</h3>
          <p className="text-sm text-muted-foreground">Kirim pertanyaan via email</p>
        </a>

        <a
          href="/dashboard/request-penawaran"
          className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6 text-center hover:bg-purple-100 transition-colors cursor-pointer"
        >
          <p className="text-4xl mb-3">📝</p>
          <h3 className="font-bold text-foreground mb-2">Form Penawaran</h3>
          <p className="text-sm text-muted-foreground">Isi form request penawaran</p>
        </a>
      </div>
    </div>
  )
}
