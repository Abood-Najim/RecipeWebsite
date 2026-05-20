import { Container, Row, Col } from 'react-bootstrap'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="bg-dark text-light mt-auto py-4">
      <Container>
        <Row>
          <Col md={6} className="text-center text-md-start mb-3 mb-md-0">
            <p className="mb-0">© {currentYear} RecipeFinder – Discover delicious recipes</p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <p className="mb-0">Powered by Forkify API</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer