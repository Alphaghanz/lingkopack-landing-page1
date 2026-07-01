'use client'

import { MessageCircle, Mail } from 'lucide-react'
import Image from "next/image";
import Link from "next/link";
import { Trochut } from "next/font/google";

const trochut = Trochut({
  weight: "700",
  subsets: ["latin"],
});

export default function Footer() {
  return (
    <footer className="bg-black text-background pt-16 pb-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
  <Image
    src="/logo.png"
    alt="LingkoPack"
    width={42}
    height={42}
    className="rounded-full object-cover"
  />

  <span className={`${trochut.className} text-2xl text-white`}>
    LingkoPack
  </span>
</div>
            <p className="text-gray-300">
              Solusi kemasan dan sablon plastik berkualitas untuk bisnis Anda
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/lingkopack/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/100 rounded-full flex items-center justify-center hover:bg-primary transition-colors text-sm"
              >
                📷
              </a>
              <a
                href="https://wa.me/6285190802069"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/100 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=info@lingkopack.com"
                className="w-10 h-10 bg-white/100 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Produk</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#produk" className="hover:text-primary transition-colors">Zipper Bag</a></li>
              <li><a href="#produk" className="hover:text-primary transition-colors">Ziplock</a></li>
              <li><a href="#produk" className="hover:text-primary transition-colors">Standing Pouch</a></li>
              <li><a href="#produk" className="hover:text-primary transition-colors">Poly Mailer</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Layanan</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#layanan" className="hover:text-primary transition-colors">Packaging Lengkap</a></li>
              <li><a href="#layanan" className="hover:text-primary transition-colors">Jasa Sablon</a></li>
              <li><a href="#proses" className="hover:text-primary transition-colors">Cara Pesan</a></li>
              <li><a href="#faq" className="hover:text-primary transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Kontak</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <a href="https://wa.me/6285190802069" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=info@lingkopack.com" className="hover:text-primary transition-colors">
                  Email
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">
                  Lokasi
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-300 text-sm">
            <p>&copy; 2024 LingkoPack. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
