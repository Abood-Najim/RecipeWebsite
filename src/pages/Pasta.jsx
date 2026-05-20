import { useState, useEffect } from 'react'
import { Row, Col } from 'react-bootstrap'
import axios from 'axios'
import RecipeCard from '../components/Card/RecipeCard.jsx'
import Loader from '../components/Loader/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage/ErrorMessage.jsx'

const API_URL = 'https://forkify-api.jonas.io/api/v2/recipes?search=pasta'

const Pasta = () => {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const getRecipes = async () => {
    try {
      const response = await axios.get(API_URL)
      setRecipes(response.data.data.recipes)
    } catch (err) {
      setError('Could not load pasta recipes.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getRecipes()
  }, [])

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />

  return (
    <div>
      <div className="page-header">
        <h1>Pasta Recipes</h1>
        <p className="text-muted">Classic and modern pasta dishes for every occasion</p>
      </div>
      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {recipes.map(recipe => (
          <Col key={recipe.id}>
            <RecipeCard recipe={recipe} />
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default Pasta