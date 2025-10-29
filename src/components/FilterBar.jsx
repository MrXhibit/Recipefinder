import React from 'react'

export function FilterBar({
  cuisines,
  categories,
  selectedCuisine,
  selectedCategory,
  onSelectCuisine,
  onSelectCategory,
  disabled,
}) {
  return (
    <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
      <select
        className="w-full sm:w-auto min-w-[200px] rounded-xl border border-gray-300 bg-white px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        value={selectedCuisine}
        onChange={(e) => onSelectCuisine(e.target.value)}
        disabled={disabled}
        aria-label="Filter by cuisine"
      >
        <option value="">All Cuisines</option>
        {cuisines.map((c) => (
          <option key={c.strArea} value={c.strArea}>{c.strArea}</option>
        ))}
      </select>

      <select
        className="w-full sm:w-auto min-w-[200px] rounded-xl border border-gray-300 bg-white px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        value={selectedCategory}
        onChange={(e) => onSelectCategory(e.target.value)}
        disabled={disabled}
        aria-label="Filter by category"
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c.strCategory} value={c.strCategory}>{c.strCategory}</option>
        ))}
      </select>
    </div>
  )
}


