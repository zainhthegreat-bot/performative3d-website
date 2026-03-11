'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center font-bold text-xl">
              P3D
            </div>
            <span className="font-bold text-xl hidden sm:block">Performative 3D</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="hover:text-purple-400 transition">Home</Link>
            <Link href="/gallery" className="hover:text-purple-400 transition">Gallery</Link>
            <Link href="/services" className="hover:text-purple-400 transition">Services</Link>
            <Link href="/materials" className="hover:text-purple-400 transition">Materials</Link>
            <Link href="/pricing" className="hover:text-purple-400 transition">Pricing</Link>
            <Link href="/contact" className="hover:text-purple-400 transition">Contact</Link>
            <Link href="/order" className="bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition">
              Order Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link href="/" className="block hover:text-purple-400" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/gallery" className="block hover:text-purple-400" onClick={() => setIsOpen(false)}>Gallery</Link>
            <Link href="/services" className="block hover:text-purple-400" onClick={() => setIsOpen(false)}>Services</Link>
            <Link href="/materials" className="block hover:text-purple-400" onClick={() => setIsOpen(false)}>Materials</Link>
            <Link href="/pricing" className="block hover:text-purple-400" onClick={() => setIsOpen(false)}>Pricing</Link>
            <Link href="/contact" className="block hover:text-purple-400" onClick={() => setIsOpen(false)}>Contact</Link>
            <Link href="/order" className="block bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded-lg font-semibold text-center" onClick={() => setIsOpen(false)}>
              Order Now
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
