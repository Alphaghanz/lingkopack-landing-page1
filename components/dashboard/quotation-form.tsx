'use client'

import { useState } from 'react'
import { Mail, CheckCircle, X } from 'lucide-react'

interface FormData {
  companyName: string
  contactPerson: string
  email: string
  phone: string
  productType: string
  quantity: string
  specifications: string
  deadline: string
  budget: string
  message: string
}

export default function QuotationForm() {
  const [formData, setFormData] = useState<FormData>({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    productType: '',
    quantity: '',
    specifications: '',
    deadline: '',
    budget: '',
    message: '',
  })

  const [showSuccess, setShowSuccess] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.companyName.trim()) newErrors.companyName = 'Nama perusahaan wajib diisi'
    if (!formData.contactPerson.trim()) newErrors.contactPerson = 'Nama kontak wajib diisi'
    if (!formData.email.trim()) newErrors.email = 'Email wajib diisi'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Email tidak valid'
    if (!formData.phone.trim()) newErrors.phone = 'Nomor telepon wajib diisi'
    if (!formData.productType) newErrors.productType = 'Jenis produk wajib dipilih'
    if (!formData.quantity.trim()) newErrors.quantity = 'Jumlah pesanan wajib diisi'
    if (!formData.deadline) newErrors.deadline = 'Tenggat waktu wajib dipilih'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    // Simulate form submission
    console.log('Form submitted:', formData)
    setShowSuccess(true)
    
    // Reset form
    setFormData({
      companyName: '',
      contactPerson: '',
      email: '',
      phone: '',
      productType: '',
      quantity: '',
      specifications: '',
      deadline: '',
      budget: '',
      message: '',
    })

    // Hide success message after 5 seconds
    setTimeout(() => {
      setShowSuccess(false)
    }, 5000)
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Mail className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">Request Penawaran</h1>
        </div>
        <p className="text-muted-foreground">Isi form di bawah untuk mendapatkan penawaran khusus dari tim kami</p>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background border border-border rounded-xl p-8 max-w-md w-full text-center">
            <div className="mb-4 flex justify-center">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Terima Kasih!</h2>
            <p className="text-muted-foreground mb-6">
              Request penawaran Anda telah dikirim. Tim kami akan menghubungi Anda dalam waktu 1-2 jam kerja.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="bg-primary text-white font-semibold px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-card border border-border rounded-xl p-6 md:p-8">
        <div className="space-y-6">
          {/* Company Info */}
          <div>
            <h2 className="text-xl font-bold text-foreground mb-4">Informasi Perusahaan</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Nama Perusahaan *
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="PT. Nama Perusahaan"
                  className={`w-full px-4 py-2 bg-secondary border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.companyName ? 'border-accent' : 'border-border'
                  }`}
                />
                {errors.companyName && (
                  <p className="text-xs text-accent mt-1">{errors.companyName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Nama Kontak *
                </label>
                <input
                  type="text"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleChange}
                  placeholder="Nama lengkap"
                  className={`w-full px-4 py-2 bg-secondary border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.contactPerson ? 'border-accent' : 'border-border'
                  }`}
                />
                {errors.contactPerson && (
                  <p className="text-xs text-accent mt-1">{errors.contactPerson}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="email@example.com"
                  className={`w-full px-4 py-2 bg-secondary border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.email ? 'border-accent' : 'border-border'
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-accent mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Nomor Telepon *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="08xxxxxxxxxx"
                  className={`w-full px-4 py-2 bg-secondary border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.phone ? 'border-accent' : 'border-border'
                  }`}
                />
                {errors.phone && (
                  <p className="text-xs text-accent mt-1">{errors.phone}</p>
                )}
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div>
            <h2 className="text-xl font-bold text-foreground mb-4">Detail Produk</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Jenis Produk *
                </label>
                <select
                  name="productType"
                  value={formData.productType}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 bg-secondary border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.productType ? 'border-accent' : 'border-border'
                  }`}
                >
                  <option value="">Pilih jenis produk</option>
                  <option value="zipper">Kemasan Zipper</option>
                  <option value="ziplock">Kemasan Ziplock</option>
                  <option value="standing">Standing Pouch</option>
                  <option value="cup">Cup Plastik</option>
                  <option value="tas">Tas Belanja</option>
                  <option value="other">Lainnya</option>
                </select>
                {errors.productType && (
                  <p className="text-xs text-accent mt-1">{errors.productType}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Jumlah Pesanan (pcs) *
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="1000"
                  min="1000"
                  className={`w-full px-4 py-2 bg-secondary border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.quantity ? 'border-accent' : 'border-border'
                  }`}
                />
                {errors.quantity && (
                  <p className="text-xs text-accent mt-1">{errors.quantity}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Tenggat Waktu *
                </label>
                <select
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 bg-secondary border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.deadline ? 'border-accent' : 'border-border'
                  }`}
                >
                  <option value="">Pilih tenggat waktu</option>
                  <option value="urgent">Sangat Mendesak (&lt; 3 hari)</option>
                  <option value="week">1-2 minggu</option>
                  <option value="month">2-4 minggu</option>
                  <option value="flexible">Fleksibel</option>
                </select>
                {errors.deadline && (
                  <p className="text-xs text-accent mt-1">{errors.deadline}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Budget
                </label>
                <input
                  type="text"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  placeholder="Rp 5.000.000"
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          {/* Specifications */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Spesifikasi Produk
            </label>
            <textarea
              name="specifications"
              value={formData.specifications}
              onChange={handleChange}
              placeholder="Deskripsikan spesifikasi yang Anda butuhkan (ukuran, warna, jenis cetak, dll)"
              rows={3}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Pesan Tambahan
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tambahan informasi atau pertanyaan lainnya"
              rows={3}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-primary text-white font-semibold py-3 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Kirim Request Penawaran
          </button>
        </div>
      </form>

      <p className="text-xs text-muted-foreground text-center mt-4">
        Kami menjamin privasi data Anda dan akan merespons dalam waktu 1-2 jam kerja
      </p>
    </div>
  )
}
