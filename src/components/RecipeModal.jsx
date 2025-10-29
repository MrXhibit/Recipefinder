import React, { useEffect, useMemo } from 'react'
import { X } from 'lucide-react'

export function RecipeModal({ isOpen, onClose, meal }) {
  if (!isOpen) return null

  const ingredients = useMemo(() => {
    if (!meal || meal.error) return []
    const list = []
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`]
      const measure = meal[`strMeasure${i}`]
      if (ing && ing.trim()) {
        list.push(`${ing}${measure && measure.trim() ? ` - ${measure}` : ''}`)
      }
    }
    return list
  }, [meal])

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div
          className="w-full max-w-3xl bg-white rounded-2xl shadow-xl animate-fade-in max-h-[85vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 border-b border-gray-200 bg-white/95 backdrop-blur">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
              {meal?.error ? 'Error' : (meal?.strMeal || 'Loading…')}
            </h2>
            <button
              onClick={onClose}
              aria-label="Close details"
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {!meal || (!meal.error && !meal.strMeal) ? (
            <div className="p-8 flex justify-center">
              <span className="spinner" aria-label="Loading"></span>
            </div>
          ) : meal.error ? (
            <div className="p-6 text-center text-red-600">{meal.error}</div>
          ) : (
            <div className="p-5 grid gap-5 sm:grid-cols-2">
              <div>
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="w-full rounded-xl shadow max-h-64 object-cover"
                />
                <div className="mt-4">
                  <h3 className="font-semibold text-gray-800">Ingredients</h3>
                  <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
                    {ingredients.length === 0 ? (
                      <li>No ingredients available.</li>
                    ) : (
                      ingredients.map((item, idx) => <li key={idx}>{item}</li>)
                    )}
                  </ul>
                  {meal?.strYoutube && (
                    <a
                      href={meal.strYoutube}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block mt-3 px-3 py-1 text-sm bg-red-500 text-white rounded-md hover:bg-red-600"
                      aria-label="Watch YouTube tutorial"
                    >
                      ▶ Watch Tutorial
                    </a>
                  )}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Instructions</h3>
                <p className="mt-2 whitespace-pre-line text-gray-700 leading-relaxed">
                  {meal.strInstructions || 'No instructions provided.'}
                </p>
                {meal.strSource && (
                  <a
                    href={meal.strSource}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-4 text-emerald-700 hover:underline"
                  >
                    View source
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


