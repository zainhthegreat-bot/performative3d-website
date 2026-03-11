import OrderForm from '@/components/OrderForm'
import Link from 'next/link'

export const metadata = {
  title: 'Order - 3D Printing Service | Performative 3D',
  description: 'Order 3D prints online. Upload STL/3MF or paste MakerWorld link. Fast delivery in Pakistan.',
}

export default function Order() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">Place Your Order</h1>
        <p className="text-gray-300 mb-8">
          Send us your STL/3MF file or paste a MakerWorld link. We'll calculate the price and confirm before printing.
        </p>

        <div className="bg-white/5 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">How it works</h2>
          <div className="grid md:grid-cols-4 gap-4 text-center">
            <div className="p-4">
              <div className="text-3xl mb-2">📤</div>
              <p className="text-sm">Send file or link</p>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-2">💬</div>
              <p className="text-sm">We confirm price</p>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-2">🖨️</div>
              <p className="text-sm">We print it</p>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-2">📦</div>
              <p className="text-sm">We deliver</p>
            </div>
          </div>
        </div>

        <OrderForm />

        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Questions? Contact us on{' '}
            <a href="https://wa.me/923335090434" className="text-purple-400 hover:underline">WhatsApp</a>
            {' '}or{' '}
            <a href="https://instagram.com/performative3d" className="text-purple-400 hover:underline">Instagram</a>
          </p>
        </div>
      </div>
    </div>
  )
}
