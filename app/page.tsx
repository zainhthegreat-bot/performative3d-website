import Hero from '@/components/Hero'
import FeaturedModels from '@/components/FeaturedModels'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <FeaturedModels />
      
      <section className="py-20 bg-black/50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Why Choose <span className="text-gradient">Performative 3D</span>?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 mt-8">
            <div className="bg-white/5 p-6 rounded-xl">
              <div className="text-4xl mb-2">🇵🇰</div>
              <h3 className="font-semibold">Made in Pakistan</h3>
              <p>Support local innovation and Islamabad-based production</p>
            </div>
            <div className="bg-white/5 p-6 rounded-xl">
              <div className="text-4xl mb-2">⚡</div>
              <h3 className="font-semibold">Fast Delivery</h3>
              <p>Same/Next day in Islamabad<br/>2-3 days nationwide</p>
            </div>
            <div className="bg-white/5 p-6 rounded-xl">
              <div className="text-4xl mb-2">💰</div>
              <h3 className="font-semibold">Fair Pricing</h3>
              <p>PKR 20/gram<br/>Free delivery on 5K+ orders</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Ready to Print?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Send us your STL/3MF file or paste a MakerWorld link
          </p>
          <a href="/order" className="inline-block bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition">
            Order Now →
          </a>
        </div>
      </section>
    </main>
  )
}
