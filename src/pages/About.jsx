import { Row, Col, Card } from 'react-bootstrap'

const About = () => {
  return (
    <div>
      <div className="page-header">
        <h1>About RecipeFinder</h1>
        <p className="text-muted">Learn more about our mission and team</p>
      </div>
      
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow-sm">
            <Card.Body>
              <h4>Our Mission</h4>
              <p>
                RecipeFinder helps you discover thousands of delicious recipes from around the world.
                Powered by the <strong>Forkify API</strong>, we bring you the best pizza, burger, 
                pasta, and many other dishes.
              </p>
              
              <h4 className="mt-4">Our Story</h4>
              <p>
                Built with Love by food enthusiasts, RecipeFinder aims to make cooking fun and accessible 
                for everyone. Whether you're a beginner or a professional chef, you'll find inspiration here.
              </p>
              
              <h4 className="mt-4">Technology</h4>
              <p>
                This website is built using modern web technologies including React, React Router, 
                Bootstrap 5, Axios, and the Forkify API.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default About