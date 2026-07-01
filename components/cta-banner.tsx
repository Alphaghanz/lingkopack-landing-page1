'use client'

export default function CTABanner() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary via-blue-700 to-primary">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
          Siap Membuat Kemasan Brand Anda Lebih Profesional?
        </h2>

        <p className="text-lg text-blue-100 max-w-2xl mx-auto">
          Hubungi LingkoPack hari ini dan dapatkan konsultasi gratis untuk kemasan impian Anda
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <a
            href="https://wa.me/6285190802069"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary rounded-xl hover:bg-blue-50 transition-all font-bold text-lg shadow-lg hover:shadow-xl"
          >
            Hubungi WhatsApp
          </a>
        
        </div>

        {/* Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-white/20">
          <div>
            <p className="text-blue-100 text-sm mb-2">Jam Operasional</p>
            <p className="text-white font-semibold">Senin - Jumat: 08:00 - 17:00</p>
          </div>
          <div>
            <p className="text-blue-100 text-sm mb-2">Lokasi</p>
            <p className="text-white font-semibold">Surabaya, Jawa Timur</p>
          </div>
          <div>
            <p className="text-blue-100 text-sm mb-2">Respon Cepat</p>
            <p className="text-white font-semibold">WhatsApp 24/7</p>
          </div>
        </div>
      </div>
    </section>
  )
}
