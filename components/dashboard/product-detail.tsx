'use client'

import Link from 'next/link'
import { ArrowLeft, Check } from 'lucide-react'

interface ProductDetailProps {
  productId: string
}

const PRODUCT_DATA: Record<string, any> = {
  '1': {
    name: 'Kemasan Zipper 200ml',
    category: 'Zipper',
    price: 'Rp 500 - 2000',
    image: '📦',
    description: 'Kemasan plastik dengan zipper untuk minuman dan makanan ringan',
    fullDescription: 'Kemasan plastik berkualitas tinggi dengan sistem zipper yang mudah dibuka dan ditutup. Cocok untuk berbagai produk makanan ringan, minuman, atau produk kecil lainnya.',
    specifications: [
      'Volume: 200ml',
      'Material: Plastik HDPE food grade',
      'Sistem: Zipper yang dapat dibuka tutup',
      'Tebal: 0.1mm - 0.15mm',
      'Warna: Transparan atau custom',
    ],
    colors: ['Transparan', 'Putih', 'Custom'],
    minOrder: '1000 pcs',
    leadTime: '5-7 hari',
    customization: true,
  },
  '2': {
    name: 'Kemasan Ziplock 500ml',
    category: 'Ziplock',
    price: 'Rp 800 - 3000',
    image: '📦',
    description: 'Kemasan plastik transparan dengan tutup ziplock yang rapat',
    fullDescription: 'Kemasan plastik premium dengan tutup ziplock yang sangat rapat, ideal untuk menjaga kesegaran produk. Banyak digunakan untuk makanan kering, snack, dan produk lainnya.',
    specifications: [
      'Volume: 500ml',
      'Material: Plastik PE food grade',
      'Sistem: Ziplock dengan seal rapat',
      'Tebal: 0.08mm - 0.12mm',
      'Dimensi: 15 x 25 cm',
    ],
    colors: ['Transparan', 'Putih', 'Warna custom'],
    minOrder: '500 pcs',
    leadTime: '3-5 hari',
    customization: true,
  },
}

export default function ProductDetail({ productId }: ProductDetailProps) {
  const product = PRODUCT_DATA[productId] || PRODUCT_DATA['1']

  return (
    <div className="p-6 md:p-8">
      {/* Back Button */}
      <Link
        href="/dashboard/produk"
        className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Kembali ke Katalog</span>
      </Link>

      {/* Product Header */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Image */}
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl aspect-square flex items-center justify-center text-9xl">
          {product.image}
        </div>

        {/* Info */}
        <div>
          <p className="text-sm text-primary font-semibold mb-2">{product.category}</p>
          <h1 className="text-4xl font-bold text-foreground mb-4">{product.name}</h1>
          <p className="text-2xl text-primary font-bold mb-6">{product.price}</p>
          <p className="text-foreground text-lg mb-6">{product.description}</p>

          {/* CTA Buttons */}
          <div className="flex gap-3">
            <Link
              href={`/dashboard/estimasi-harga?product=${productId}`}
              className="flex-1 bg-primary text-white font-semibold py-3 rounded-lg hover:bg-primary/90 transition-colors text-center"
            >
              Hitung Harga
            </Link>
            <Link
              href={`/dashboard/request-penawaran?product=${productId}`}
              className="flex-1 bg-secondary text-primary font-semibold py-3 rounded-lg hover:bg-secondary/80 transition-colors text-center"
            >
              Minta Penawaran
            </Link>
          </div>
        </div>
      </div>

      {/* Detailed Info */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Description */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Deskripsi Detail</h2>
          <p className="text-foreground mb-6">{product.fullDescription}</p>

          <h3 className="text-xl font-bold text-foreground mb-3">Spesifikasi Teknis</h3>
          <ul className="space-y-2">
            {product.specifications.map((spec: string, idx: number) => (
              <li key={idx} className="flex items-start gap-3 text-foreground">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Additional Info */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Informasi Pemesanan</h2>

          {/* Colors */}
          <div className="mb-6">
            <h3 className="font-semibold text-foreground mb-3">Pilihan Warna</h3>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color: string, idx: number) => (
                <button
                  key={idx}
                  className="px-4 py-2 bg-secondary border border-border rounded-lg text-foreground hover:border-primary transition-colors"
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Order Info */}
          <div className="bg-secondary rounded-lg p-4 space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Minimum Order</p>
              <p className="text-lg font-bold text-foreground">{product.minOrder}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Lead Time</p>
              <p className="text-lg font-bold text-foreground">{product.leadTime}</p>
            </div>
            {product.customization && (
              <div>
                <p className="text-sm text-muted-foreground">Kustomisasi</p>
                <p className="text-lg font-bold text-primary">Tersedia</p>
              </div>
            )}
          </div>

          {/* Features */}
          <div className="mt-6">
            <h3 className="font-semibold text-foreground mb-3">Keunggulan Produk</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-foreground">
                <Check className="w-4 h-4 text-primary" />
                Kualitas food grade
              </li>
              <li className="flex items-center gap-2 text-foreground">
                <Check className="w-4 h-4 text-primary" />
                Harga kompetitif
              </li>
              <li className="flex items-center gap-2 text-foreground">
                <Check className="w-4 h-4 text-primary" />
                Pengiriman cepat
              </li>
              <li className="flex items-center gap-2 text-foreground">
                <Check className="w-4 h-4 text-primary" />
                Customisasi tersedia
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
