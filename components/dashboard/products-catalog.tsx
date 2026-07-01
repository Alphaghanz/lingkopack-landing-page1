'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, Grid, List } from 'lucide-react'

interface Product {
  id: string
  name: string
  category: string
  price: string
  description: string
  image: string
}

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Kemasan Zipper 200ml',
    category: 'Zipper',
    price: 'Rp 500 - 2000',
    description: 'Kemasan plastik dengan zipper untuk minuman dan makanan ringan',
    image: '📦',
  },
  {
    id: '2',
    name: 'Kemasan Ziplock 500ml',
    category: 'Ziplock',
    price: 'Rp 800 - 3000',
    description: 'Kemasan plastik transparan dengan tutup ziplock yang rapat',
    image: '📦',
  },
  {
    id: '3',
    name: 'Standing Pouch 250ml',
    category: 'Standing Pouch',
    price: 'Rp 1000 - 3500',
    description: 'Kemasan berdiri dengan valve jika diperlukan',
    image: '📦',
  },
  {
    id: '4',
    name: 'Cup Plastik 16 oz',
    category: 'Cup',
    price: 'Rp 600 - 2500',
    description: 'Gelas plastik premium untuk minuman panas dan dingin',
    image: '🥤',
  },
  {
    id: '5',
    name: 'Tas Belanja Tebal',
    category: 'Tas Belanja',
    price: 'Rp 2000 - 5000',
    description: 'Tas plastik dengan pegangan yang kokoh dan tebal',
    image: '🛍️',
  },
  {
    id: '6',
    name: 'Film Plastik Custom',
    category: 'Film',
    price: 'Harga Khusus',
    description: 'Film plastik custom dengan desain dan ukuran sesuai kebutuhan',
    image: '🎨',
  },
  {
    id: '7',
    name: 'Box Kemasan Premium',
    category: 'Box',
    price: 'Rp 1500 - 5000',
    description: 'Kotak kemasan Premium untuk produk eletronik dan kosmetik',
    image: '📦',
  },
  {
    id: '8',
    name: 'Label Stiker Custom',
    category: 'Label',
    price: 'Rp 100 - 500',
    description: 'Stiker label custom untuk branding produk Anda',
    image: '🏷️',
  },
  {
    id: '9',
    name: 'Bubble Wrap Roll',
    category: 'Packing Material',
    price: 'Rp 50.000 - 200.000',
    description: 'Bubble wrap untuk pengaman pengiriman',
    image: '🎀',
  },
]

const CATEGORIES = ['Semua', 'Zipper', 'Ziplock', 'Standing Pouch', 'Cup', 'Tas Belanja', 'Film', 'Box', 'Label', 'Packing Material']

export default function ProductsCatalog() {
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchCategory = selectedCategory === 'Semua' || product.category === selectedCategory
    const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCategory && matchSearch
  })

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Katalog Produk</h1>
        <p className="text-muted-foreground">Jelajahi koleksi lengkap kemasan dan layanan sablon kami</p>
      </div>

      {/* Search and View Controls */}
      <div className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Cari produk..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'grid'
                ? 'bg-primary text-white'
                : 'bg-secondary text-foreground hover:bg-secondary/80'
            }`}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'list'
                ? 'bg-primary text-white'
                : 'bg-secondary text-foreground hover:bg-secondary/80'
            }`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-primary text-white'
                : 'bg-secondary text-foreground hover:bg-secondary/80'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/dashboard/produk/${product.id}`}
              className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="h-40 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">
                {product.image}
              </div>
              <div className="p-4">
                <p className="text-xs text-primary font-semibold mb-1">{product.category}</p>
                <h3 className="text-lg font-bold text-foreground mb-2">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{product.description}</p>
                <p className="text-primary font-semibold">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/dashboard/produk/${product.id}`}
              className="bg-card border border-border rounded-lg p-4 flex items-center gap-4 hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg flex items-center justify-center text-4xl group-hover:scale-110 transition-transform flex-shrink-0">
                {product.image}
              </div>
              <div className="flex-1">
                <p className="text-xs text-primary font-semibold mb-1">{product.category}</p>
                <h3 className="text-lg font-bold text-foreground mb-1">{product.name}</h3>
                <p className="text-sm text-muted-foreground">{product.description}</p>
              </div>
              <p className="text-primary font-semibold text-lg">{product.price}</p>
            </Link>
          ))}
        </div>
      )}

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">Produk tidak ditemukan</p>
        </div>
      )}
    </div>
  )
}
