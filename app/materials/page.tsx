import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Materials - Premium Filaments | Performative 3D',
  description: 'High-quality 3D printing filaments: PLA, TPU, Wood PLA, Galaxy PLA, Nylon composite.',
}

const materials = [
  {
    name: 'Galaxy PLA Premium',
    price: 'PKR 7,500',
    weight: '1kg spool',
    description: 'Premium sparkly filament for stunning cosmic effects',
    features: ['Sparkly finish', 'Multiple cosmic colors', 'Easy to print', 'Great for decorative items'],
    color: 'from-purple-500 to-blue-500',
  },
  {
    name: 'Wood PLA',
    price: 'PKR 7,500',
    weight: '1kg spool',
    description: 'Contains real wood fibers for natural wood-like finish',
    features: ['Real wood fibers', 'Can be stained', 'Paintable', 'Natural aesthetic'],
    color: 'from-amber-700 to-yellow-900',
  },
  {
    name: 'TPU Flexible',
    price: 'PKR 8,000',
    weight: '1kg spool',
    description: 'Flexible filament for elastic, durable prints',
    features: ['Shore 95A hardness', 'Phone cases', 'Gaskets & seals', 'Excellent layer adhesion'],
    color: 'from-gray-600 to-gray-800',
  },
  {
    name: 'PLA Nylon Composite',
    price: 'PKR 11,000',
    weight: '1kg spool',
    description: 'Combines PLA ease with nylon strength',
    features: ['High impact resistance', 'Mechanical parts', 'Functional prototypes', 'Easy printing'],
    color: 'from-slate-500 to-slate-700',
  },
]

export default function Materials() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">Filament Materials</h1>
        <p className="text-gray-300 mb-12">Premium quality filaments for every project</p>

        <div className="grid md:grid-cols-2 gap-8">
          {materials.map((material) => (
            <div key={material.name} className="bg-white/5 rounded-xl overflow-hidden hover:bg-white/10 transition">
              <div className={`h-2 bg-gradient-to-r ${material.color}`}></div>
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-2">{material.name}</h2>
                <p className="text-purple-400 font-semibold mb-4">{material.price} · {material.weight}</p>
                <p className="text-gray-300 mb-4">{material.description}</p>
                <ul className="space-y-2">
                  {material.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <span className="text-green-400">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/order" className="inline-block bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-4 rounded-lg font-semibold">
            Order Filament →
          </Link>
        </div>
      </div>
    </div>
  )
}
