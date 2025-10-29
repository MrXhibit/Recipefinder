import React, { useEffect, useMemo, useRef, useState } from 'react'
import { RecipeCard } from './RecipeCard.jsx'

const GRADIENTS = [
  'from-orange-400 to-red-500',
  'from-green-500 to-emerald-600',
  'from-sky-500 to-blue-600',
  'from-pink-500 to-rose-600',
  'from-amber-400 to-yellow-500',
  'from-purple-500 to-indigo-600',
]

export function CuisineSection({ cuisine, index = 0, searchQuery = '', onCardClick }) {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(false)
  const [visibleCount, setVisibleCount] = useState(6)
  const scrollRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    const fetchCuisineRecipes = async () => {
      setLoading(true)
      try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${encodeURIComponent(cuisine)}`)
        const data = await res.json()
        if (!cancelled) setRecipes(data.meals || [])
      } catch {
        if (!cancelled) setRecipes([])
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchCuisineRecipes()
    return () => { cancelled = true }
    // reset pagination when cuisine changes
    setVisibleCount(6)
  }, [cuisine])

  const filtered = useMemo(() => {
    if (!searchQuery) return recipes
    const q = searchQuery.toLowerCase()
    return recipes.filter((m) => (m.strMeal || '').toLowerCase().includes(q))
  }, [recipes, searchQuery])

  if (searchQuery && filtered.length === 0) return null

  const displayList = filtered.slice(0, visibleCount)

  return (
    <section className="mb-8 relative group">
      <div className="flex items-center justify-between mb-3">
        <h2 className={`text-xl font-semibold text-white px-4 py-2 rounded-lg inline-block bg-gradient-to-r ${GRADIENTS[index % GRADIENTS.length]} shadow`}>
          {cuisine} Cuisine
        </h2>
      </div>
      {loading ? (
        <div className="py-6"><span className="spinner" aria-label="Loading"></span></div>
      ) : (
        <>
        {/* Left scroll button (always visible on mobile, hover-revealed on desktop) */}
        <button
          onClick={() => scrollRef.current?.scrollBy({ left: -300, behavior: 'smooth' })}
          aria-label="Scroll left"
          className="flex sm:flex absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 text-gray-700 hover:bg-orange-100 backdrop-blur-md rounded-full shadow-md w-10 h-10 justify-center items-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition z-20"
        >
          ‹
        </button>

        <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-2 scroll-smooth snap-x scrollbar-hide" role="list">
          {displayList.map((meal) => (
            <div role="listitem" key={meal.idMeal} className="shrink-0 w-48 snap-center">
              <RecipeCard meal={meal} onClick={onCardClick} badge={cuisine} />
            </div>
          ))}
        </div>

        {/* Right scroll button (always visible on mobile, hover-revealed on desktop) */}
        <button
          onClick={() => scrollRef.current?.scrollBy({ left: 300, behavior: 'smooth' })}
          aria-label="Scroll right"
          className="flex sm:flex absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 text-gray-700 hover:bg-orange-100 backdrop-blur-md rounded-full shadow-md w-10 h-10 justify-center items-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition z-20"
        >
          ›
        </button>
        {visibleCount < filtered.length && (
          <div className="flex justify-center mt-3">
            <button
              onClick={() => setVisibleCount((n) => n + 6)}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg shadow hover:bg-emerald-700 active:scale-95 transition"
              aria-label="Load more recipes"
            >
              Load More
            </button>
          </div>
        )}
        </>
      )}
    </section>
  )
}


