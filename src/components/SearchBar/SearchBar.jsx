import { useState } from 'react'
import { Form, Button, InputGroup } from 'react-bootstrap'

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) onSearch(query.trim())
  }

  return (
    <Form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: '600px' }}>
      <InputGroup>
        <Form.Control
          type="text"
          placeholder="Search recipes (e.g., pizza, pasta, chicken)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          size="lg"
        />
        <Button type="submit" variant="warning">
          Search
        </Button>
      </InputGroup>
    </Form>
  )
}

export default SearchBar