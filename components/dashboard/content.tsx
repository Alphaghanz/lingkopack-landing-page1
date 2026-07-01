'use client'

import Link from 'next/link'
import { Package, Calculator, FileText, TrendingUp } from 'lucide-react'

export default function DashboardContent() {
  const stats = [
    {
      title: 'Total Produk',
      value: '24',
      description: 'Jenis kemasan tersedia',
      icon: Package,
      href: '/dashboard/produk',
      color: 'bg-blue-50 text-primary',
    },
    {
      title: 'Jenis Kemasan',
      value: '9',
      description: 'Kategori produk',
      icon: Package,
      href: '/dashboard/produk',
      color: 'bg-green-50 text-green-600',
    },
    {
      title: 'Layanan',
      value: '3',
      description: 'Tipe layanan sablon',
      icon: TrendingUp,
      href: '/dashboard/tentang',
      color: 'bg-purple-50 text-purple-600',
    },
    {
      title: 'Tahap Proses',
      value: '6',
      description: 'Dari order hingga kirim',
      icon: FileText,
      href: '/landing#proses',
      color: 'bg-orange-50 text-orange-600',
    },
  ]

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Selamat datang di LingkoPack Management</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link
              key={stat.title}
              href={stat.href}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="w-6 h-6" />
              </div>
              <p className="text-muted-foreground text-sm mb-1">{stat.title}</p>
              <p className="text-3xl font-bold text-foreground mb-2">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </Link>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="text-xl font-bold text-foreground mb-4">Aksi Cepat</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/dashboard/produk"
            className="flex items-center gap-4 p-4 bg-secondary rounded-lg hover:bg-primary/10 transition-colors"
          >
            <Package className="w-8 h-8 text-primary" />
            <div>
              <p className="font-semibold text-foreground">Lihat Produk</p>
              <p className="text-sm text-muted-foreground">Jelajahi katalog lengkap</p>
            </div>
          </Link>
          
          <Link
            href="/dashboard/estimasi-harga"
            className="flex items-center gap-4 p-4 bg-secondary rounded-lg hover:bg-primary/10 transition-colors"
          >
            <Calculator className="w-8 h-8 text-primary" />
            <div>
              <p className="font-semibold text-foreground">Hitung Harga</p>
              <p className="text-sm text-muted-foreground">Estimasi biaya pemesanan</p>
            </div>
          </Link>
          
          <Link
            href="/dashboard/request-penawaran"
            className="flex items-center gap-4 p-4 bg-secondary rounded-lg hover:bg-primary/10 transition-colors"
          >
            <FileText className="w-8 h-8 text-primary" />
            <div>
              <p className="font-semibold text-foreground">Minta Penawaran</p>
              <p className="text-sm text-muted-foreground">Dapatkan penawaran khusus</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
