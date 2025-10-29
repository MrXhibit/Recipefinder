import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { SearchBar } from '../components/SearchBar.jsx'
import { FilterBar } from '../components/FilterBar.jsx'
import { CuisineSection } from '../components/CuisineSection.jsx'
import { RecipeGrid } from '../components/RecipeGrid.jsx'
import { RecipeModal } from '../components/RecipeModal.jsx'

const FILTER_BY_INGREDIENT = 'https://www.themealdb.com/api/json/v1/1/filter.php?i='
const SEARCH_BY_NAME = 'https://www.themealdb.com/api/json/v1/1/search.php?s='
const LOOKUP_BY_ID = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i='
const RANDOM_MEAL = 'https://www.themealdb.com/api/json/v1/1/random.php'

export default function Home() {
  const [query, setQuery] = useState('')
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedDetails, setSelectedDetails] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [cuisines, setCuisines] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCuisine, setSelectedCuisine] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [liveQuery, setLiveQuery] = useState('')
  const [debouncedLiveQuery, setDebouncedLiveQuery] = useState('')

  const friendlyMessage = useMemo(() => {
    if (loading) return ''
    if (error) return error
    if (!query) return 'Start by entering an ingredient above.'
    if (query && recipes.length === 0) return 'No recipes found. Try another ingredient.'
    return ''
  }, [loading, error, query, recipes.length])

  useEffect(() => {
    const id = setTimeout(() => setDebouncedLiveQuery(liveQuery.trim().toLowerCase()), 250)
    return () => clearTimeout(id)
  }, [liveQuery])

  const fetchRecipes = useCallback(async (userQuery) => {
    const trimmed = userQuery.trim()
    if (!trimmed) {
      setError('Please enter an ingredient or dish name to search.')
      setRecipes([])
      return
    }
    setLoading(true)
    setError('')
    try {
      let res = await fetch(`${FILTER_BY_INGREDIENT}${encodeURIComponent(trimmed)}`)
      if (!res.ok) throw new Error('Network response was not ok')
      let data = await res.json()
      if (!data.meals) {
        res = await fetch(`${SEARCH_BY_NAME}${encodeURIComponent(trimmed)}`)
        if (!res.ok) throw new Error('Network response was not ok')
        data = await res.json()
      }
      if (Array.isArray(data.meals) && data.meals.length > 0) {
        setRecipes(data.meals)
      } else {
        setRecipes([])
        setError('No recipes found. Try another ingredient or dish name.')
      }
    } catch (e) {
      setError('Failed to fetch recipes. Please try again.')
      setRecipes([])
    } finally {
      setLoading(false)
    }
  }, [])

  const openDetails = useCallback(async (mealId) => {
    setModalOpen(true)
    setSelectedDetails(null)
    try {
      const res = await fetch(`${LOOKUP_BY_ID}${mealId}`)
      if (!res.ok) throw new Error('Network error')
      const data = await res.json()
      setSelectedDetails(data.meals?.[0] || null)
    } catch {
      setSelectedDetails({ error: 'Failed to load details.' })
    }
  }, [])

  const closeModal = useCallback(() => {
    setModalOpen(false)
    setSelectedDetails(null)
  }, [])

  const fetchRandom = useCallback(async () => {
    setLoading(true)
    setError('')
    setQuery('')
    try {
      const res = await fetch(RANDOM_MEAL)
      if (!res.ok) throw new Error('Network error')
      const data = await res.json()
      setRecipes(data.meals || [])
    } catch {
      setError('Could not fetch a random recipe. Please try again.')
      setRecipes([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const [areaRes, catRes] = await Promise.all([
          fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list'),
          fetch('https://www.themealdb.com/api/json/v1/1/list.php?c=list'),
        ])
        const [areaData, catData] = await Promise.all([areaRes.json(), catRes.json()])
        setCuisines(areaData.meals || [])
        setCategories(catData.meals || [])
      } catch {
        // ignore
      }
    }
    fetchFilters()
  }, [])

  const fetchByCuisine = useCallback(async (area) => {
    setSelectedCuisine(area)
    setSelectedCategory('')
    if (!area) { setRecipes([]); setError(''); return }
    setLoading(true); setError('')
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${encodeURIComponent(area)}`)
      if (!res.ok) throw new Error('Network error')
      const data = await res.json()
      setRecipes(data.meals || [])
    } catch { setError('Failed to fetch by cuisine. Please try again.'); setRecipes([]) }
    finally { setLoading(false) }
  }, [])

  const fetchByCategory = useCallback(async (category) => {
    setSelectedCategory(category)
    setSelectedCuisine('')
    if (!category) { setRecipes([]); setError(''); return }
    setLoading(true); setError('')
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`)
      if (!res.ok) throw new Error('Network error')
      const data = await res.json()
      setRecipes(data.meals || [])
    } catch { setError('Failed to fetch by category. Please try again.'); setRecipes([]) }
    finally { setLoading(false) }
  }, [])

  return (
    <div id="home" className="bg-gradient-to-b from-amber-50 via-orange-100 to-rose-50 min-h-screen">
      <main className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
        <div className="mb-3 flex justify-end">
          <button
            onClick={fetchRandom}
            className="text-sm inline-flex items-center gap-2 rounded-full bg-emerald-600 text-white px-3 sm:px-4 py-2 shadow hover:bg-emerald-700 active:scale-[0.98] transition"
            aria-label="Random Recipe"
          >
            Surprise me
          </button>
        </div>
        <section className="mb-8 sm:mb-10 animate-fade-in">
          <SearchBar value={query} onChange={setQuery} onSearch={() => fetchRecipes(query)} loading={loading} />
          {!query && !selectedCuisine && !selectedCategory && (
            <div className="mx-auto max-w-3xl mt-4">
              <input
                type="text"
                value={liveQuery}
                onChange={(e) => setLiveQuery(e.target.value)}
                placeholder="Live filter dishes across cuisines…"
                className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                aria-label="Live filter dishes"
              />
            </div>
          )}
          <FilterBar cuisines={cuisines} categories={categories} selectedCuisine={selectedCuisine} selectedCategory={selectedCategory} onSelectCuisine={fetchByCuisine} onSelectCategory={fetchByCategory} disabled={loading} />
          {recipes.length > 0 && query.trim() && (
            <p className="mt-3 text-center text-gray-700">Showing results for <span className="font-semibold">“{query.trim()}”</span></p>
          )}
          {friendlyMessage && (<p className="mt-4 text-center text-gray-600">{friendlyMessage}</p>)}
        </section>
        <section className="animate-fade-in">
          {loading ? (
            <div className="flex justify-center py-16"><span className="spinner" aria-label="Loading"></span></div>
          ) : (
            <>
              {(!query && !selectedCuisine && !selectedCategory) ? (
                <>
                  {cuisines.slice(0, 12).map((c, idx) => (
                    <CuisineSection key={c.strArea} cuisine={c.strArea} index={idx} searchQuery={debouncedLiveQuery} onCardClick={openDetails} />
                  ))}
                </>
              ) : (
                <RecipeGrid recipes={recipes} onCardClick={openDetails} />
              )}
            </>
          )}
        </section>
      </main>
      <RecipeModal isOpen={modalOpen} onClose={closeModal} meal={selectedDetails} />
      <footer className="text-center text-gray-600 py-6 text-sm">© 2025 Harish B — Built with React + Tailwind + TheMealDB API</footer>
    </div>
  )
}


