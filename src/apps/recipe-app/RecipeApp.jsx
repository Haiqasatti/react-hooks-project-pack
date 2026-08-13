import { useState, useEffect } from 'react'
import './RecipeApp.css'

const SEARCH_URL = 'https://www.themealdb.com/api/json/v1/1/search.php'
const CATEGORY_LIST_URL = 'https://www.themealdb.com/api/json/v1/1/list.php?c=list'

function RecipeApp() {
  // Controlled search input
  const [searchTerm, setSearchTerm] = useState('')

  // Currently selected category from the dropdown ('' = All)
  const [selectedCategory, setSelectedCategory] = useState('')

  // All recipes currently loaded from the API (before category filtering)
  const [recipes, setRecipes] = useState([])

  // List of category names for the dropdown
  const [categories, setCategories] = useState([])

  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // ---------- FETCH RECIPES ----------
  const fetchRecipes = async (url) => {
    setIsLoading(true)
    setErrorMessage('')

    try {
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Something went wrong while fetching recipes.')
      }

      const data = await response.json()
      setRecipes(data.meals || [])
    } catch (error) {
      setRecipes([])
      setErrorMessage(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  // ---------- INITIAL LOAD ----------
  useEffect(() => {
    fetchRecipes(`${SEARCH_URL}?f=a`)

    const loadCategories = async () => {
      try {
        const response = await fetch(CATEGORY_LIST_URL)
        const data = await response.json()
        const categoryNames = data.meals.map((item) => item.strCategory)
        setCategories(categoryNames)
      } catch {
        setCategories([])
      }
    }

    loadCategories()
  }, [])

  // ---------- SEARCH ----------
  const handleSearch = (e) => {
    e.preventDefault()
    const trimmedTerm = searchTerm.trim()
    if (trimmedTerm === '') return
    fetchRecipes(`${SEARCH_URL}?s=${encodeURIComponent(trimmedTerm)}`)
  }

  // ---------- FILTER (client-side) ----------
  const filteredRecipes = selectedCategory
    ? recipes.filter((recipe) => recipe.strCategory === selectedCategory)
    : recipes

  return (
    <div className="recipe-app">
      <h2>Food Recipe App</h2>
      <p className="recipe-subtitle">Search and filter recipes, powered by TheMealDB</p>

      <div className="controls">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search recipes by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <select
          className="category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {isLoading && <p className="state-message">Loading recipes...</p>}

      {!isLoading && errorMessage && (
        <p className="state-message error-message">⚠️ {errorMessage}</p>
      )}

      {!isLoading && !errorMessage && filteredRecipes.length === 0 && (
        <p className="state-message">No recipes found. Try a different search or filter.</p>
      )}

      {!isLoading && !errorMessage && filteredRecipes.length > 0 && (
        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <div key={recipe.idMeal} className="recipe-card">
              <img src={recipe.strMealThumb} alt={recipe.strMeal} />
              <div className="recipe-card-body">
                <h3>{recipe.strMeal}</h3>
                <p className="recipe-category">{recipe.strCategory}</p>
                {recipe.strArea && <p className="recipe-area">{recipe.strArea} cuisine</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default RecipeApp