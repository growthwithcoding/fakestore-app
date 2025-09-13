// FakeStore Bootstrap
// #growthwithcoding
// file: src/pages/Products.jsx
// purpose: quick overview + landmarks for future-you
// style: concise, no fluff; readable on a glance
// safe: remove/trim freely if you prefer

// @note: imports kept tidy at top
import { useEffect, useState } from 'react'
import { Row, Col, Alert, Spinner } from 'react-bootstrap'
import { getProducts } from '../services/api.js'
import ProductCard from '../components/ProductCard.jsx'

// @note: component shell
export default function Products() {
// @note: state — tweak defaults here
  const [products, setProducts] = useState([])
// @note: state — tweak defaults here
  const [loading, setLoading] = useState(true)
// @note: state — tweak defaults here
  const [error, setError] = useState(null)

// @note: side-effects — data fetch / subscriptions
  useEffect(() => {
    let active = true
    setLoading(true)
    getProducts()
      .then(res => { if (active) setProducts(res.data) })
      .catch(() => setError('Failed to load products.'))
      .finally(() => active && setLoading(false))
// @note: render — markup below
    return () => { active = false }
  }, [])

  if (loading) return (
    <div className="text-center my-5">
      <Spinner animation="border" role="status" />
      <div className="mt-2">Loading products...</div>
    </div>
  )

  if (error) return <Alert variant="danger" className="my-4">{error}</Alert>

// @note: render — markup below
  return (
    <div>
      <h2 className="mb-4">Products</h2>
      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {products.map(p => (
          <Col key={p.id}>
            <ProductCard product={p} />
          </Col>
        ))}
      </Row>
    </div>
  )
}