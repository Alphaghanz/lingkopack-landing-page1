'use client'

import { ArrowRight } from 'lucide-react'
import { useState } from 'react'

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = [
    'all',
    'Zipper',
    'Ziplock',
    'HD Plong',
    'Klip Pond PE',
    'Standing Pouch',
    'Spunbond',
    'OPP',
    'Poly Mailer',
    'Paper Bag',
  ]

  const products = [
    {
      category: 'Zipper',
      name: 'Kemasan Zipper Custom',
      description: 'Kemasan dengan penutup zipper yang nyaman dan aman',
      features: ['Tahan air', 'Dapat digunakan kembali', 'Custom print tersedia'],
      image: '/zipper.png',
    },
    {
      category: 'Ziplock',
      name: 'Kemasan Ziplock Premium',
      description: 'Kemasan ziplock berkualitas tinggi untuk berbagai produk',
      features: ['Seal sempurna', 'Material LDPE', 'Sablon berkualitas'],
      image: '/ziplock.png',
    },
    {
      category: 'Standing Pouch',
      name: 'Standing Pouch Custom',
      description: 'Kemasan standing yang elegan untuk produk premium',
      features: ['Desain modern', 'Stand kokoh', 'Berat produk hingga 5kg'],
      image: '/standingpouch.png',
    },
    {
      category: 'Poly Mailer',
      name: 'Poly Mailer Branded',
      description: 'Amplop plastik dengan branding untuk pengiriman',
      features: ['Material tebal', 'Waterproof', 'Custom ukuran'],
      image: '/polymaler.png',
    },
    {
      category: 'Paper Bag',
      name: 'Paper Bag Ramah Lingkungan',
      description: 'Kemasan kertas yang ramah lingkungan dan berkualitas',
      features: ['Material daur ulang', 'Desain unik', 'Eco-friendly'],
      image: '/paperbag.png',
    },
    {
      category: 'OPP',
      name: 'Kemasan OPP Bening',
      description: 'Kemasan OPP transparan untuk produk yang ingin terlihat',
      features: ['Bening jernih', 'Tahan lama', 'Berbagai ukuran'],
      image: '/opp.png',
    },
    {
      category: 'Spunbond',
      name: 'Tas Spunbond Custom',
      description: 'Tas belanja dari material spunbond yang kuat',
      features: ['Material kuat', 'Desain fleksibel', 'Ramah lingkungan'],
      image: '/spunbound.png',
    },
    {
      category: 'HD Plong',
      name: 'Kemasan HD Plong',
      description: 'Kemasan dari material HD yang tahan lama',
      features: ['Material HD', 'Desain custom', 'Harga terjangkau'],
      image: '/hdplong.png',
    },
  ]

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter((p) => p.category === activeCategory)

  return (
    <section id="produk" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Produk Kami
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Berbagai pilihan kemasan berkualitas untuk kebutuhan bisnis Anda
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-background text-foreground hover:bg-muted border border-border'
              }`}
            >
              {cat === 'all' ? 'Semua Produk' : cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, i) => (
            <div
              key={i}
              className="group bg-background rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1 border border-border"
            >
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {product.category}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {product.description}
                </p>

                <div className="space-y-2">
                  {product.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
