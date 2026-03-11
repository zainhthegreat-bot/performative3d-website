import Link from 'next/link'

import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services - 3D Printing, Modeling, Filament | Performative 3D',
  description: 'Professional 3D printing services, custom modeling, and filament sales in Islamabad, Pakistan.',
}

const services = [
  {
    title: '3D Printing Service',
    price: 'PKR 20/gram',
    description: 'Professional 3D printing with fast turnaround',
    features: ['STL/3MF file support', 'Multiple materials', 'Quality assurance', 'Post-processing options'],
    icon: '🖨️',
  },
  {
    title: 'Custom 3D Modeling',
    price: 'From PKR 500',
    description: 'Custom designs from your ideas or sketches',
    features: ['Concept to CAD', 'STL/3MF/STEP formats', 'Revisions included', 'Free consultation'],
    icon: '🎨',
  },
  {
    title: 'Filament Sales',
    price: 'From PKR 7,500',
    description: 'Premium quality filaments for your printer',
    features: ['PLA variants', 'TPU flexible', 'Galaxy sparkly', 'Wood composite'],
    icon: '🧵',
  },
]

export default function Services() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">Our Services</h1>
        <p className="text-gray-300 mb-12">Professional 3D printing solutions in Pakistan</p>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.title} className="bg-white/5 rounded-xl p-6 hover:bg-white/10 transition">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h2 className="text-2xl font-bold mb-2">{service.title}</h2>
              <p className="text-purple-400 font-semibold mb-4">{service.price}</p>
              <p className="text-gray-300 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/order" className="inline-block bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-4 rounded-lg font-semibold text-lg">
            Start Your Project →
          </Link>
        </div>
      </div>
    </div>
  )
}
