// FakeStore Bootstrap
// #growthwithcoding
// file: src/components/AppNavbar.jsx
// purpose: quick overview + landmarks for future-you
// style: concise, no fluff; readable on a glance
// safe: remove/trim freely if you prefer

// @note: imports kept tidy at top
import { Navbar, Container, Nav } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'

// @note: component shell
const AppNavbar = () => (
  <Navbar expand="lg" className="py-3 shadow-sm glassy-navbar" data-bs-theme="dark">
    <Container>
      <Navbar.Brand as={NavLink} to="/">FakeStore</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="ms-auto">
          <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
          <Nav.Link as={NavLink} to="/products">Products</Nav.Link>
          <Nav.Link as={NavLink} to="/add-product">Add Product</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
)

export default AppNavbar