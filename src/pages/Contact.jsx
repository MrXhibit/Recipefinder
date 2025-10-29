import React from 'react'

export default function Contact() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-100 flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-3xl font-bold text-orange-600 mb-4">Contact Us</h1>
      <p className="max-w-xl text-gray-700 mb-4">Have feedback or collaboration ideas? Let’s connect!</p>
      <a
        href="mailto:harish.b2209@gmail.com"
        className="px-4 py-2 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition"
      >
        📧 Email Us
      </a>
    </main>
  )
}


