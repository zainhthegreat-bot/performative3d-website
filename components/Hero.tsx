import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />
      
      {/* Animated particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400 rounded-full opacity-50 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
          Pakistan&apos;s First
          <br />
          <span className="text-gradient">3D Printing Brand</span>
          <span className="ml-2">🇵🇰</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Transform your ideas into reality. Custom 3D prints, premium filaments, and professional modeling services.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link 
            href="/order" 
            className="bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition"
          >
            Order Now
          </Link>
          <Link 
            href="/gallery" 
            className="border border-white/20 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition"
          >
            Browse Gallery
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-gray-400">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💰</span>
            <span>PKR 20/gram</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚡</span>
            <span>Fast delivery</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🇵🇰</span>
            <span>Islamabad based</span>
          </div>
        </div>
      </div>
    </section>
  )
}
