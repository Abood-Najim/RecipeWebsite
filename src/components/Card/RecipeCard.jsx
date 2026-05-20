import { Card, Button } from 'react-bootstrap'

const RecipeCard = ({ recipe }) => {
  return (
    <Card className="h-100 shadow-sm border-0">
      <Card.Img 
        variant="top" 
        src={recipe.image_url} 
        alt={recipe.title}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fs-6 mb-2">
          {recipe.title.length > 45 ? recipe.title.slice(0,45) + '…' : recipe.title}
        </Card.Title>
        <Card.Text className="text-muted small mb-3">
          by {recipe.publisher}
        </Card.Text>
        <Button 
          variant="warning" 
          size="sm" 
          className="mt-auto"
          onClick={() => alert('Recipe details coming soon!')}
        >
          View Recipe →
        </Button>
      </Card.Body>
    </Card>
  )
}

export default RecipeCard