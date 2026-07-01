'use client'

import { useState } from 'react'
import { Calculator } from 'lucide-react'

interface CalculatorState {
  productType: string
  quantity: string
  size: string
  printingType: string
  printingArea: string
}

export default function PriceCalculator() {
  const [formData, setFormData] = useState<CalculatorState>({
    productType: 'zipper',
    quantity: '1000',
    size: 'small',
    printingType: 'simpel',
    printingArea: 'single',
  })

  const [result, setResult] = useState<{ price: number; breakdown: any } | null>(null)

  const productPrices: Record<string, number> = {
    zipper: 500,
    ziplock: 800,
    standing: 1000,
    cup: 600,
    tas: 2000,
  }

  const sizePrices: Record<string, number> = {
    small: 200,
    medium: 500,
    large: 1000,
  }

  const printingPrices: Record<string, number> = {
    simpel: 100,
    warna: 300,
    full: 500,
  }

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const calculatePrice = () => {
    const basePrice = productPrices[formData.productType] || 500
    const sizeMultiplier = (sizePrices[formData.size] || 200) / 200
    const printingCost = printingPrices[formData.printingType] || 100
    const quantity = parseInt(formData.quantity) || 1000

    const unitPrice = basePrice * sizeMultiplier
    const printingFeePerUnit = formData.printingArea === 'single' ? printingCost : printingCost * 1.5
    const totalPerUnit = unitPrice + printingFeePerUnit

    // Apply volume discount
    let discount = 0
    if (quantity >= 5000) discount = 0.1
    else if (quantity >= 3000) discount = 0.08
    else if (quantity >= 2000) discount = 0.05

    const finalPrice = totalPerUnit * quantity * (1 - discount)

    setResult({
      price: finalPrice,
      breakdown: {
        unitPrice,
        printingFeePerUnit,
        quantity,
        discount,
        totalPerUnit,
        discountAmount: totalPerUnit * quantity * discount,
      },
    })
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Calculator className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">Estimasi Harga</h1>
        </div>
        <p className="text-muted-foreground">Hitung perkiraan harga pemesanan Anda</p>
      </div>

      {/* Form */}
      <div className="bg-card border border-border rounded-xl p-6 md:p-8 mb-8">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Product Type */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Jenis Produk
            </label>
            <select
              name="productType"
              value={formData.productType}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="zipper">Kemasan Zipper</option>
              <option value="ziplock">Kemasan Ziplock</option>
              <option value="standing">Standing Pouch</option>
              <option value="cup">Cup Plastik</option>
              <option value="tas">Tas Belanja</option>
            </select>
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Jumlah Pesanan (pcs)
            </label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="1000"
              step="100"
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <p className="text-xs text-muted-foreground mt-1">Minimum: 1000 pcs</p>
          </div>

          {/* Size */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Ukuran
            </label>
            <select
              name="size"
              value={formData.size}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="small">Kecil (200ml)</option>
              <option value="medium">Sedang (500ml)</option>
              <option value="large">Besar (1000ml+)</option>
            </select>
          </div>

          {/* Printing Type */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Jenis Cetak
            </label>
            <select
              name="printingType"
              value={formData.printingType}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="simpel">Simpel (1 warna)</option>
              <option value="warna">Multi Warna</option>
              <option value="full">Full Color</option>
            </select>
          </div>

          {/* Printing Area */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Area Cetak
            </label>
            <select
              name="printingArea"
              value={formData.printingArea}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="single">Satu Sisi</option>
              <option value="both">Dua Sisi</option>
            </select>
          </div>
        </div>

        {/* Calculate Button */}
        <button
          onClick={calculatePrice}
          className="w-full mt-6 bg-primary text-white font-semibold py-3 rounded-lg hover:bg-primary/90 transition-colors"
        >
          Hitung Harga
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-6 md:p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Hasil Estimasi</h2>

          {/* Breakdown */}
          <div className="bg-background rounded-lg p-6 mb-6 space-y-3">
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <span className="text-foreground">Harga per unit</span>
              <span className="font-semibold text-foreground">
                Rp {result.breakdown.unitPrice.toLocaleString('id-ID')}
              </span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <span className="text-foreground">Biaya cetak per unit</span>
              <span className="font-semibold text-foreground">
                Rp {result.breakdown.printingFeePerUnit.toLocaleString('id-ID')}
              </span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <span className="text-foreground">Total per unit</span>
              <span className="font-semibold text-foreground">
                Rp {result.breakdown.totalPerUnit.toLocaleString('id-ID')}
              </span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <span className="text-foreground">Jumlah pesanan</span>
              <span className="font-semibold text-foreground">{result.breakdown.quantity.toLocaleString('id-ID')} pcs</span>
            </div>
            {result.breakdown.discount > 0 && (
              <div className="flex justify-between items-center pb-3 border-b border-border">
                <span className="text-foreground">
                  Diskon ({(result.breakdown.discount * 100).toFixed(0)}%)
                </span>
                <span className="font-semibold text-accent">
                  -Rp {result.breakdown.discountAmount.toLocaleString('id-ID')}
                </span>
              </div>
            )}
          </div>

          {/* Final Price */}
          <div className="bg-primary text-white rounded-lg p-6 text-center">
            <p className="text-sm font-medium mb-2">Total Harga Perkiraan</p>
            <p className="text-4xl font-bold">
              Rp {result.price.toLocaleString('id-ID')}
            </p>
            <p className="text-xs mt-2 opacity-90">*Harga dapat berubah sesuai detail spesifikasi</p>
          </div>

          {/* Note */}
          <div className="mt-6 p-4 bg-background border border-border rounded-lg">
            <p className="text-sm text-foreground">
              <strong>Catatan:</strong> Estimasi harga di atas adalah perkiraan. Untuk penawaran resmi yang lebih akurat, silakan hubungi tim kami atau isi form request penawaran.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
