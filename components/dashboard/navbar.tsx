'use client'

import { Bell, Search, User } from 'lucide-react'
import Link from 'next/link'

export default function DashboardNavbar() {
  return (
    <nav className="bg-background border-b border-border px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
     
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 hover:bg-secondary rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
        </button>
        
        <Link href="/dashboard/tentang" className="flex items-center gap-2 px-3 py-2 hover:bg-secondary rounded-lg transition-colors">
          <User className="w-5 h-5 text-foreground" />
          <span className="text-sm font-medium text-foreground hidden sm:inline">Profil</span>
        </Link>
      </div>
    </nav>
  )
}
