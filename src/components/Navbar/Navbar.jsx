import { Navbar as BSNavbar, Nav, Container } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <BSNavbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow">
      <Container>
        <BSNavbar.Brand as={NavLink} to="/" className="fw-bold text-warning">
          RecipeFinder
        </BSNavbar.Brand>
        <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/">Home</Nav.Link>
            <Nav.Link as={NavLink} to="/pizza">Pizza</Nav.Link>
            <Nav.Link as={NavLink} to="/burger">Burger</Nav.Link>
            <Nav.Link as={NavLink} to="/pasta">Pasta</Nav.Link>
            <Nav.Link as={NavLink} to="/about">About</Nav.Link>
            <Nav.Link as={NavLink} to="/policy">Policy</Nav.Link>
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  )
}

export default Navbar