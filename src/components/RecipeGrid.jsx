import React from 'react'
import { RecipeCard } from './RecipeCard.jsx'

export function RecipeGrid({ recipes, onCardClick }) {
  if (!recipes || recipes.length === 0) {
    return null
  }

  return (
    <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {recipes.map((meal) => (
        <RecipeCard key={meal.idMeal} meal={meal} onClick={onCardClick} />
      ))}
    </div>
  )
}


