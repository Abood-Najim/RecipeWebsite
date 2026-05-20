import { Routes, Route } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'
import Home from './pages/Home'
import Pizza from './pages/Pizza'
import Burger from './pages/Burger'
import Pasta from './pages/Pasta'
import About from './pages/About'
import Policy from './pages/Policy'

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1">
        <Container className="py-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pizza" element={<Pizza />} />
            <Route path="/burger" element={<Burger />} />
            <Route path="/pasta" element={<Pasta />} />
            <Route path="/about" element={<About />} />
            <Route path="/policy" element={<Policy />} />
          </Routes>
        </Container>
      </main>
      <Footer />
    </div>
  )
}

export default App