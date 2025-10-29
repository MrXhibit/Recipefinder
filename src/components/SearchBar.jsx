import React, { useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'

export function SearchBar({ value, onChange, onSearch, loading }) {
  const [localValue, setLocalValue] = useState(value)
  const timerRef = useRef(null)

  useEffect(() => setLocalValue(value), [value])

  useEffect(() => {
    // debounce API search
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      if (localValue && localValue.trim().length >= 2) onSearch()
    }, 300)
    return () => clearTimeout(timerRef.current)
  }, [localValue])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onSearch()
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="relative flex items-center">
        <Search className="absolute left-4 h-5 w-5 text-gray-400" />
        <input
          type="text"
          value={localValue}
          onChange={(e) => { setLocalValue(e.target.value); onChange(e.target.value) }}
          onKeyDown={handleKeyDown}
          placeholder="Enter an ingredient..."
          aria-label="Search by ingredient"
          className="w-full rounded-2xl border border-gray-300 bg-white pl-12 pr-28 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
        />
        {localValue && (
          <button
            type="button"
            onClick={() => { setLocalValue(''); onChange('') }}
            className="absolute right-24 p-2 text-gray-400 hover:text-gray-600"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <button
          type="button"
          onClick={onSearch}
          disabled={loading}
          className="absolute right-2 rounded-xl bg-emerald-600 text-white px-4 py-2 shadow-lg hover:bg-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? 'Searching…' : 'Search'}
        </button>
      </div>
    </div>
  )
}


