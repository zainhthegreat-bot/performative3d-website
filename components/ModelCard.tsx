interface Model {
  id: string
  name: string
  makerworld_url: string
  category: string
  estimated_weight: number
}

interface ModelCardProps {
  model: Model
}

export default function ModelCard({ model }: ModelCardProps) {
  const price = model.estimated_weight * 20

  return (
    <a
      href={model.makerworld_url}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-white/5 rounded-xl overflow-hidden hover:bg-white/10 transition group"
    >
      <div className="aspect-square bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
        <span className="text-6xl opacity-50 group-hover:opacity-100 transition">🖨️</span>
      </div>
      <div className="p-4">
        <span className="text-xs text-purple-400 uppercase tracking-wider">{model.category}</span>
        <h3 className="font-semibold mb-2 mt-1">{model.name}</h3>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">~{model.estimated_weight}g</span>
          <span className="text-purple-400 font-semibold">PKR {price}</span>
        </div>
        <p className="text-xs text-gray-500 mt-2">Click to view on MakerWorld</p>
      </div>
    </a>
  )
}
