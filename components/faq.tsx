'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(0)

  const faqs = [
    {
      id: 0,
      question: 'Berapa minimal order untuk custom packaging?',
      answer:
        'Minimal order kami adalah 100 unit untuk packaging lengkap. Untuk jasa sablon saja, minimal order bisa lebih fleksibel tergantung jenis produk. Hubungi kami untuk diskusi lebih lanjut.',
    },
    {
      id: 1,
      question: 'Apakah bisa custom logo dan design?',
      answer:
        'Tentu bisa! Kami menyediakan layanan custom design sesuai dengan brand identity Anda. Tim designer kami siap membantu mewujudkan visi branding Anda menjadi kemasan yang sempurna.',
    },
    {
      id: 2,
      question: 'Berapa lama waktu produksi?',
      answer:
        'Waktu produksi rata-rata 7-14 hari tergantung kompleksitas design dan volume pesanan. Estimasi detail akan kami berikan saat konsultasi awal.',
    },
    {
      id: 3,
      question: 'Apakah melayani pengiriman luar kota?',
      answer:
        'Ya, kami melayani pengiriman ke seluruh Indonesia. Biaya pengiriman akan kami hitung berdasarkan lokasi dan berat paket. Untuk pesanan besar, kami bisa negosiasi ongkir.',
    },
    {
      id: 4,
      question: 'Bagaimana proses pembayaran?',
      answer:
        'Kami menerima pembayaran melalui transfer bank. Untuk pesanan besar, kami bisa negosiasi sistem pembayaran (DP dan pelunasan).',
    },
    {
      id: 5,
      question: 'Apa garansi kualitas kemasan Anda?',
      answer:
        'Semua produk kami melalui quality control yang ketat. Jika ada cacat produksi, kami siap mengganti atau memperbaiki sesuai kesepakatan.',
    },
  ]

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Pertanyaan Umum
          </h2>
          <p className="text-lg text-muted-foreground">
            Temukan jawaban untuk pertanyaan yang sering ditanyakan
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="border border-border rounded-lg overflow-hidden hover:border-primary transition-colors"
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between p-6 bg-background hover:bg-muted transition-colors text-left"
              >
                <h3 className="font-semibold text-lg text-foreground pr-4">
                  {faq.question}
                </h3>
                <ChevronDown
                  size={24}
                  className={`flex-shrink-0 text-primary transition-transform duration-300 ${
                    openId === faq.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openId === faq.id && (
                <div className="px-6 py-4 bg-secondary border-t border-border">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Masih ada pertanyaan lain?
          </p>
          <a
            href="https://wa.me/6285190802069"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-8 py-3 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            Hubungi Kami via WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
