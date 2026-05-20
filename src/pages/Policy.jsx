import { Row, Col, Card } from 'react-bootstrap'

const Policy = () => {
  return (
    <div>
      <div className="page-header">
        <h1>Subscription & Privacy Policy</h1>
        <p className="text-muted">How we handle your data and subscriptions</p>
      </div>
      
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <h4>Subscription Policy</h4>
              <p>
                RecipeFinder is <strong>completely free</strong> to use. No subscription required. 
                All recipes are publicly available via the Forkify API.
              </p>
            </Card.Body>
          </Card>
          
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <h4>Privacy Policy</h4>
              <p>
                <strong>We do not collect any personal data.</strong> Your searches are not stored. 
                We use no cookies or tracking mechanisms.
              </p>
            </Card.Body>
          </Card>
          
          <Card className="shadow-sm">
            <Card.Body>
              <h4>Contact Information</h4>
              <p>
                If you have any questions, please contact us at:<br />
                <strong>Email:</strong> privacy@recipefinder.com
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Policy