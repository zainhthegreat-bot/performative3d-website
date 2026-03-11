import Link from 'next/link'
import ModelCard from '@/components/ModelCard'
import models from '@/data/featured-models.json'

export const metadata = {
  title: 'Gallery - 3D Models | Performative 3D',
  description: 'Browse popular 3D models and choose what to print. Curated selection from MakerWorld.',
}

export default function Gallery() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">Model Gallery</h1>
        <p className="text-gray-300 mb-8">
          Browse popular models. Click to view on MakerWorld,        </p>

        <div className="mb-8">
          <a 
            href="https://makerworld.com/en/search?keyword="
            target="_blank"
            className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition"
          >
            🔍 Search MakerWorld
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {models.map((model) => (
            <ModelCard key={model.id} model={model} />
          ))}
        </div>
      </div>
    </div>
  )
}
