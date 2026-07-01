'use client'

import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Hubungi Kami
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Siap membantu kebutuhan kemasan dan sablon plastik Anda
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info Cards */}
          <div className="bg-secondary rounded-xl p-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Alamat</h3>
                <p className="text-muted-foreground">
                Bandarejo RT 11 RW 05 Gg Protokol No. 22, Sememi, Benowo
                </p>
              </div>
            </div>

           
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">WhatsApp</h3>
                <a
                  href="https://wa.me/6285190802069"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  +6285190802069
                </a>
              </div>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="bg-secondary rounded-xl p-8">
            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Clock className="w-6 h-6 text-primary" />
              Jam Operasional
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Senin - Jumat</span>
                <span className="font-semibold text-foreground">08:00 - 17:00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sabtu</span>
                <span className="font-semibold text-foreground">08:00 - 13:00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Minggu</span>
                <span className="font-semibold text-foreground">Tutup</span>
              </div>
              <div className="border-t border-border pt-3 mt-3">
                <p className="text-sm text-muted-foreground">
                  Untuk konsultasi di luar jam kerja, hubungi via WhatsApp
                </p>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="bg-secondary rounded-xl p-8">
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Ikuti Kami
            </h3>
            <div className="space-y-3">
              <a
                href="https://www.instagram.com/lingkopack/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-background rounded-lg hover:bg-primary/5 transition-colors"
              >
                <div className="w-6 h-6 text-primary flex items-center justify-center">📷</div>
                <span className="text-foreground font-medium">@lingkopack</span>
              </a>
              <a
                href="https://wa.me/6285190802069"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-background rounded-lg hover:bg-primary/5 transition-colors"
              >
                <MessageCircle className="w-6 h-6 text-primary" />
                <span className="text-foreground font-medium">WhatsApp</span>
              </a>
              <a
                href="mailto:info@lingkopack.com"
                className="flex items-center gap-3 p-3 bg-background rounded-lg hover:bg-primary/5 transition-colors"
              >
                <Mail className="w-6 h-6 text-primary" />
                <span className="text-foreground font-medium">info@lingkopack.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Google Maps Placeholder */}
        <div className="bg-secondary rounded-xl overflow-hidden shadow-lg h-96">
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
              <p className="text-muted-foreground">
                Google Maps akan ditampilkan di sini
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
