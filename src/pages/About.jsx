import React from 'react'

export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-100 flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-3xl font-bold text-orange-600 mb-4">About RecipeFinder</h1>
      <p className="max-w-2xl text-gray-700 leading-relaxed">
        RecipeFinder helps busy food lovers discover dishes from around the world. Built with React, Tailwind CSS, and TheMealDB API, it offers a smooth and responsive experience for exploring cuisines, finding inspiration, and cooking something new every day!
      </p>
    </main>
  )
}


