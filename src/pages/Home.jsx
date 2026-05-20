import { useState, useEffect } from 'react'
import { Row, Col } from 'react-bootstrap'
import axios from 'axios'
import SearchBar from '../components/SearchBar/SearchBar.jsx'
import RecipeCard from '../components/Card/RecipeCard.jsx'
import Loader from '../components/Loader/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage/ErrorMessage.jsx'
import Pagination from '../components/Pagination/Pagination.jsx'

const API_BASE = 'https://forkify-api.jonas.io/api/v2/recipes'
const RESULTS_PER_PAGE = 12

const Home = () => {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('pizza')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)

  const fetchRecipes = async (query, page = 1) => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.get(`${API_BASE}?search=${query}`)
      const allRecipes = response.data.data.recipes
      setTotalResults(allRecipes.length)
      const start = (page - 1) * RESULTS_PER_PAGE
      const paginated = allRecipes.slice(start, start + RESULTS_PER_PAGE)
      setRecipes(paginated)
    } catch (err) {
      setError('Failed to load recipes. Please check your network.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecipes(searchQuery, currentPage)
  }, [searchQuery, currentPage])

  const handleSearch = (query) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }

  const totalPages = Math.ceil(totalResults / RESULTS_PER_PAGE)

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />

  return (
    <div>
      <div className="page-header">
        <h1 className="display-5">Find Your Next Favorite Meal</h1>
        <p className="text-muted">Search thousands of delicious recipes from around the world</p>
        <SearchBar onSearch={handleSearch} />
      </div>

      {recipes.length === 0 && !loading && (
        <p className="text-center text-muted">No recipes found. Try another keyword!</p>
      )}

      <Row xs={1} sm={2} md={3} lg={4} className="g-4 mt-2">
        {recipes.map(recipe => (
          <Col key={recipe.id}>
            <RecipeCard recipe={recipe} />
          </Col>
        ))}
      </Row>

      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  )
}

export default Home