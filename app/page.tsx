import Link from 'next/link'
import Image from "next/image";
import { Trochut } from "next/font/google";

const trochut = Trochut({
  weight: "700",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-md">
   <div className="mb-8">
  <div className="flex justify-center mb-6">
    <Image
      src="/logo.png"
      alt="LingkoPack Logo"
      width={80}
      height={80}
      className="rounded-full"
    />
  </div>

  <h1
    className={`${trochut.className} text-5xl text-white mb-3 text-center`}
  >
    LingkoPack
  </h1>
          <p className="text-foreground">
            Selamat datang di LingkoPack - solusi packaging terpercaya untuk bisnis Anda
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
          >
            Buka Dashboard
          </Link>
          <Link
            href="/landing"
            className="inline-flex items-center justify-center px-6 py-3 bg-secondary text-primary font-semibold rounded-lg hover:bg-secondary/80 transition-colors"
          >
            Lihat Landing Page
          </Link>
        </div>
      </div>
    </main>
  )
}
