'use client'

import { MessageCircle } from 'lucide-react'
import { useState } from 'react'

export default function FloatingWhatsApp() {
  const [isHovering, setIsHovering] = useState(false)

  return (
    <a
      href="https://wa.me/6285190802069"
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="fixed bottom-0 right-6 z-40 group"
    >
      <div className="relative">
        {/* Pulse Animation */}
        <div className="absolute inset-0 bg-primary rounded-full animate-pulse opacity-50" />

        {/* Button */}
        <div className="relative w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110">
          <MessageCircle size={28} />
        </div>

        {/* Tooltip */}
        {isHovering && (
          <div className="absolute bottom-full right-15 mb-3 bg-black text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shadow-lg animate-fade-in">
            Chat dengan kami
          </div>
        )}
      </div>
    </a>
  )
}
