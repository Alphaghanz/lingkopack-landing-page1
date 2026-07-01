'use client'

import { LayoutGrid, Package, Calculator, FileText, Info, Phone, LogOut } from 'lucide-react'
import { usePathname } from 'next/navigation'
import Image from "next/image";
import Link from "next/link";
import { Trochut } from "next/font/google";

const trochut = Trochut({
  weight: "400",
  subsets: ["latin"],
});


export default function Sidebar() {
  const pathname = usePathname()

  const menuItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutGrid },
    { label: 'Produk', href: '/dashboard/produk', icon: Package },
    { label: 'Estimasi Harga', href: '/dashboard/estimasi-harga', icon: Calculator },
    { label: 'Request Penawaran', href: '/dashboard/request-penawaran', icon: FileText },
    { label: 'Tentang', href: '/dashboard/tentang', icon: Info },
    { label: 'Kontak', href: '/dashboard/kontak', icon: Phone },
  ]

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col">
      {/* Logo */}
     <div className="p-6 border-b border-border">
  <Link href="/dashboard" className="flex items-center gap-3">
    <Image
      src="/logo.png"
      alt="LingkoPack Logo"
      width={42}
      height={42}
      className="rounded-full"
    />

    <div>
      <p className={`${trochut.className} text-xl text-white`}>
        LingkoPack
      </p>

      <p className="text-xs text-muted-foreground">
        Dashboard
      </p>
    </div>
  </Link>
</div>
      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-foreground hover:bg-secondary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-border">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Kembali ke Home</span>
        </Link>
      </div>
    </aside>
  )
}
