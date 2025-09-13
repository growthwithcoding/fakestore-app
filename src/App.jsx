// FakeStore Bootstrap
// #growthwithcoding
// file: src/App.jsx
// purpose: quick overview + landmarks for future-you
// style: concise, no fluff; readable on a glance
// safe: remove/trim freely if you prefer

// @note: imports kept tidy at top
import { Container } from 'react-bootstrap'
import { Routes, Route } from 'react-router-dom'
import AppNavbar from './components/AppNavbar.jsx'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import AddProduct from './pages/AddProduct.jsx'
import EditProduct from './pages/EditProduct.jsx'
import NotFound from './pages/NotFound.jsx'

// @note: component shell
function App() {
// @note: render — markup below
  return (
    <div className="app-bg min-vh-100 d-flex flex-column">
      <AppNavbar />
      <Container className="flex-grow-1 py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/products/:id/edit" element={<EditProduct />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Routes>
      </Container>
      <footer className="gradient-footer text-white py-4 mt-auto">
        <Container className="text-center small">
          FakeStore E-Commerce • Built with React & React-Bootstrap
        </Container>
      </footer>
    </div>
  )
}
export default App