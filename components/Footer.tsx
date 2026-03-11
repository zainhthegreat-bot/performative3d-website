import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-black/50 border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center font-bold text-xl">
                P3D
              </div>
              <span className="font-bold text-xl">Performative 3D</span>
            </div>
            <p className="text-gray-400 mb-4">
              Pakistan&apos;s first 3D printing brand. Transforming ideas into reality since 2024.
            </p>
            <p className="text-gray-500 text-sm">
              🇵🇰 Based in Islamabad, Pakistan
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/gallery" className="hover:text-white transition">Gallery</Link></li>
              <li><Link href="/services" className="hover:text-white transition">Services</Link></li>
              <li><Link href="/materials" className="hover:text-white transition">Materials</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition">Pricing</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="https://instagram.com/performative3d" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-2">
                  <span>📸</span> @performative3d
                </a>
              </li>
              <li>
                <a href="https://wa.me/923005558396" className="hover:text-white transition flex items-center gap-2">
                  <span>💬</span> WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>📍</span> Islamabad, Pakistan
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-500 text-sm">
          <p>© 2026 Performative 3D. All rights reserved.</p>
          <p className="mt-2">Made with ❤️ in Pakistan 🇵🇰</p>
        </div>
      </div>
    </footer>
  )
}
