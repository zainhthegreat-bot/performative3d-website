'use client'

import { useState } from 'react'

export default function OrderForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    modelLink: '',
    material: 'pla',
    notes: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would submit to an API
    const message = `New Order from ${formData.name}
Phone: ${formData.phone}
Address: ${formData.address}
Model: ${formData.modelLink || 'Will upload file'}
Material: ${formData.material}
Notes: ${formData.notes}`
    
    // Open WhatsApp with pre-filled message
    const whatsappUrl = `https://wa.me/923335090434?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2">Your Name *</label>
        <input
          type="text"
          required
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-purple-500 focus:outline-none"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Phone Number *</label>
        <input
          type="tel"
          required
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-purple-500 focus:outline-none"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Delivery Address *</label>
        <textarea
          required
          rows={3}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-purple-500 focus:outline-none"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">MakerWorld Link (or upload file below)</label>
        <input
          type="url"
          placeholder="https://makerworld.com/en/models/..."
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-purple-500 focus:outline-none"
          value={formData.modelLink}
          onChange={(e) => setFormData({ ...formData, modelLink: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Upload STL/3MF File</label>
        <div className="border-2 border-dashed border-white/10 rounded-lg p-8 text-center">
          <p className="text-gray-400">File upload coming soon</p>
          <p className="text-sm text-gray-500 mt-2">For now, send files via WhatsApp</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Material *</label>
        <select
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-purple-500 focus:outline-none"
          value={formData.material}
          onChange={(e) => setFormData({ ...formData, material: e.target.value })}
        >
          <option value="pla">Standard PLA</option>
          <option value="galaxy">Galaxy PLA Premium (+PKR 500)</option>
          <option value="wood">Wood PLA</option>
          <option value="tpu">TPU Flexible (+PKR 2/gram)</option>
          <option value="nylon">PLA Nylon Composite (+PKR 3/gram)</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Additional Notes</label>
        <textarea
          rows={3}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-purple-500 focus:outline-none"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Size, color preferences, special instructions..."
        />
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-purple-500 to-blue-500 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition"
      >
        Send Order via WhatsApp
      </button>
    </form>
  )
}
