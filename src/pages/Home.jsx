import { useEffect, useState } from 'react'
import { Button, Container, Row, Col, Card, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { getProducts } from '../services/api.js'

export default function Home() {
  const [featured, setFeatured] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    getProducts()
      .then(res => {
        if (!active) return
        const items = res.data || []
        const sorted = [...items].sort((a,b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
        setFeatured(sorted[0] || null)
      })
      .catch(() => setError('Failed to load featured product.'))
      .finally(() => setLoading(false))
    return () => { active = false }
  }, [])

  return (
    <div className="hero-frame">{/* OUTER curved, glassy border */}
      <div className="hero-section hero-blend d-flex align-items-center">
        <Container className="text-white px-4 px-lg-5">
          <Row className="align-items-center g-4">
            <Col lg={7} xl={7}>
              <p className="eyebrow badge rounded-pill text-dark bg-light px-3 py-2 shadow-sm">
                Module Project
              </p>
              <h1 className="display-5 fw-bold mb-3">Shop smart with FakeStore</h1>
              <p className="lead mb-4">
                Practice CRUD on a real mock API. Browse products, inspect details, and try adds/edits/deletes.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <Button as={Link} to="/products" size="lg" className="btn-cta">
                  Browse Products
                </Button>
                {featured && (
                  <Button
                    as={Link}
                    to={`/products/${featured.id}`}
                    size="lg"
                    variant="outline-light"
                    className="btn-gradient-outline"
                  >
                    View Featured
                  </Button>
                )}
              </div>
              <ul className="cta-bullets mt-4">
                <li>React Router • Axios • Bootstrap</li>
                <li>Loading & error states</li>
                <li>Mock POST / PUT / DELETE</li>
              </ul>
            </Col>

            <Col lg={5} xl={4} className="ms-lg-auto">
              <Card className="featured-card featured-hero-card shadow-lg card-raise p-3 my-2">
                <div className="featured-top p-3 d-flex justify-content-between align-items-center rounded-3">
                  <span className="badge text-bg-dark-subtle">Featured</span>
                  {featured?.rating && (
                    <span className="small text-white-50">
                      ⭐ {featured.rating.rate} ({featured.rating.count})
                    </span>
                  )}
                </div>

                <div className="ratio ratio-4x3 bg-white rounded-3 d-flex">
                  {loading ? (
                    <div className="m-auto text-center">
                      <Spinner animation="border" />
                      <div className="mt-2">Loading...</div>
                    </div>
                  ) : error ? (
                    <div className="m-auto text-center text-danger">{error}</div>
                  ) : featured ? (
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="object-fit-contain p-3 mx-auto"
                    />
                  ) : (
                    <div className="m-auto text-center text-muted">No product found</div>
                  )}
                </div>

                <Card.Body className="pt-3">
                  <Card.Title className="mb-1 text-truncate">{featured?.title || '—'}</Card.Title>
                  <Card.Text className="mb-3 small text-white-75 text-truncate-2">
                    {featured?.description || '—'}
                  </Card.Text>

                  <div className="d-flex justify-content-between align-items-center">
                    <div className="price-chip">
                      ${featured?.price?.toFixed ? featured.price.toFixed(2) : (featured?.price ?? '—')}
                    </div>
                    <div className="d-flex gap-2">
                      <Button as={Link} to="/products" size="sm" variant="dark" className="btn-gradient-outline">
                        All Products
                      </Button>
                      {featured && (
                        <Button as={Link} to={`/products/${featured.id}`} size="sm" className="btn-gradient">
                          Details
                        </Button>
                      )}
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  )
}
