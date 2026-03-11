import Link from 'next/link'
import models from '@/data/featured-models.json'

export default function FeaturedModels() {
  return (
    <section className="py-20 bg-black/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Models</h2>
          <Link href="/gallery" className="text-purple-400 hover:text-purple-300 transition">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {models.slice(0, 6).map((model) => (
            <a
              key={model.id}
              href={model.makerworld_url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 rounded-xl overflow-hidden hover:bg-white/10 transition group"
            >
              <div className="aspect-square bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                <span className="text-6xl opacity-50 group-hover:opacity-100 transition">🖨️</span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold mb-2">{model.name}</h3>
                <div className="flex justify-between text-sm text-gray-400">
                  <span>~{model.estimated_weight}g</span>
                  <span className="text-purple-400 font-semibold">
                    PKR {model.estimated_weight * 20}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://makerworld.com/en/@BambuLab"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300"
          >
            Browse more on MakerWorld →
          </a>
        </div>
      </div>
    </section>
  )
}
