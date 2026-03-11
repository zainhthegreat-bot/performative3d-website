import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us | Performative 3D - Islamabad, Pakistan',
  description: 'Contact Performative 3D for 3D printing services in Islamabad, Pakistan. WhatsApp, Instagram, and more.',
}

export default function Contact() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4 text-center">Contact Us</h1>
        <p className="text-gray-300 mb-12 text-center">Get in touch for orders, questions, or custom projects</p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <a 
            href="https://wa.me/923335090434" 
            target="_blank"
            className="bg-white/5 p-8 rounded-xl hover:bg-white/10 transition text-center"
          >
            <div className="text-5xl mb-4">💬</div>
            <h2 className="text-2xl font-bold mb-2">WhatsApp</h2>
            <p className="text-gray-300">Fastest response</p>
            <p className="text-purple-400 mt-4">+92 333 509 0434</p>
          </a>

          <a 
            href="https://instagram.com/performative3d" 
            target="_blank"
            className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-8 rounded-xl hover:from-purple-500/30 hover:to-pink-500/30 transition text-center"
          >
            <div className="text-5xl mb-4">📸</div>
            <h2 className="text-2xl font-bold mb-2">Instagram</h2>
            <p className="text-gray-300">See our work & DM</p>
            <p className="text-purple-400 mt-4">@performative3d</p>
          </a>
        </div>

        <div className="bg-white/5 rounded-xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Business Hours</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex justify-between">
              <span className="text-gray-300">Monday - Friday</span>
              <span>9:00 AM - 8:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Saturday</span>
              <span>10:00 AM - 6:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Sunday</span>
              <span>Closed</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Time Zone</span>
              <span>Pakistan (GMT+5)</span>
            </div>
          </div>
        </div>

        <div className="bg-white/5 rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-4">📍 Location</h2>
          <p className="text-gray-300 mb-2">Performative 3D</p>
          <p className="text-gray-300 mb-2">Islamabad, Pakistan</p>
          <p className="text-gray-400 text-sm mt-4">
            * We offer pickup by appointment and delivery nationwide
          </p>
        </div>
      </div>
    </div>
  )
}
