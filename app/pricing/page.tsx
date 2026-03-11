import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Pricing - 3D Printing Costs | Performative 3D',
  description: 'Transparent 3D printing pricing: PKR 20 per gram. Free delivery on orders above PKR 5,000.',
}

const examples = [
  { item: 'Phone Stand', weight: 40, price: 800 },
  { item: 'Keychain', weight: 20, price: 400 },
  { item: 'Vase (small)', weight: 80, price: 1600 },
  { item: 'Desk Organizer', weight: 150, price: 3000 },
  { item: 'Helmet Replica', weight: 500, price: 10000 },
]

export default function Pricing() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4 text-center">Simple, Transparent Pricing</h1>
        <p className="text-gray-300 mb-12 text-center">Just PKR 20 per gram. No hidden fees.</p>

        <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-xl p-8 mb-12 text-center">
          <div className="text-6xl font-bold text-gradient mb-4">PKR 20/gram</div>
          <p className="text-xl text-gray-300">Final price = Weight (g) × PKR 20</p>
          <p className="text-sm text-gray-400 mt-2">*We weigh the final print, not your file</p>
        </div>

        <h2 className="text-2xl font-bold mb-6">Example Prices</h2>
        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {examples.map((ex) => (
            <div key={ex.item} className="bg-white/5 p-4 rounded-lg flex justify-between items-center">
              <div>
                <p className="font-semibold">{ex.item}</p>
                <p className="text-sm text-gray-400">~{ex.weight}g</p>
              </div>
              <p className="text-xl font-bold text-purple-400">PKR {ex.price}</p>
            </div>
          ))}
        </div>

        <div className="bg-white/5 rounded-xl p-6 mb-12">
          <h2 className="text-2xl font-bold mb-4">Free Delivery</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-black/30 p-4 rounded-lg">
              <p className="font-semibold mb-2">📍 Islamabad</p>
              <p className="text-gray-300 text-sm">Same/Next day delivery</p>
              <p className="text-green-400 text-sm">Free on orders 5K+</p>
            </div>
            <div className="bg-black/30 p-4 rounded-lg">
              <p className="font-semibold mb-2">🇵🇰 Nationwide</p>
              <p className="text-gray-300 text-sm">2-3 days via courier</p>
              <p className="text-green-400 text-sm">Free on orders 5K+</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link href="/order" className="inline-block bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-4 rounded-lg font-semibold">
            Start Your Order →
          </Link>
        </div>
      </div>
    </div>
  )
}
