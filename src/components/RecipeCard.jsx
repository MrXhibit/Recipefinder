import React from 'react'

export function RecipeCard({ meal, onClick, badge }) {
  return (
    <div
      className="group bg-white rounded-2xl shadow-lg overflow-hidden transition-transform duration-200 hover:scale-105 cursor-pointer"
      onClick={() => onClick(meal.idMeal)}
    >
      <div className="relative aspect-video overflow-hidden">
        {badge && (
          <span className="absolute top-2 left-2 bg-white/80 text-xs px-2 py-1 rounded-full text-gray-800 shadow-sm">
            {badge}
          </span>
        )}
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 min-h-[3.25rem]">{meal.strMeal}</h3>
      </div>
    </div>
  )
}


