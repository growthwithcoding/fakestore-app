import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Alert, Button, Col, Row, Spinner, Badge } from 'react-bootstrap'
import { deleteProduct } from '../services/api.js'
import ConfirmModal from '../components/ConfirmModal.jsx'
import { useProduct } from '../useProducts.js'

function NotFoundInline({ id }){
  return (
    <div className="text-center py-5 my-5">
      <h2 className="fw-bold mb-2">Product not found</h2>
      <p className="text-white-75 mb-4">We couldn't find a product with ID <strong>#{id}</strong>.</p>
      <div className="d-flex gap-2 justify-content-center">
        <Button as={Link} to="/products" className="btn-gradient">Back to Products</Button>
        <Button as={Link} to="/" variant="outline-light" className="btn-gradient-outline">Home</Button>
      </div>
    </div>
  )
}

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: product, isLoading, isError } = useProduct(id)
  const [showConfirm, setShowConfirm] = useState(false)
  const [message, setMessage] = useState(null)

  const handleDelete = async () => {
    try {
      await deleteProduct(id)
      setMessage({ variant: 'success', text: 'Product deleted (mock). Redirecting...' })
      setTimeout(() => navigate('/products'), 900)
    } catch {
      setMessage({ variant: 'danger', text: 'Delete failed.' })
    }
  }

  if (isLoading) return (
    <div className="text-center my-5">
      <Spinner animation="border" />
      <div className="mt-2">Loading product...</div>
    </div>
  )

  if (isError || !product) return <NotFoundInline id={id} />

  const price = product.price?.toFixed ? product.price.toFixed(2) : product.price

  return (
    <div className="details-wrap">
      <Row className="g-5 align-items-start">
        {/* Left: image */}
        <Col lg={6}>
          <div className="details-media card-raise shadow-lg">
            <div className="ratio ratio-4x3 bg-white rounded-4 p-4 d-flex">
              <img src={product.image} alt={product.title} className="object-fit-contain mx-auto" />
            </div>
            <div className="price-bubble-lg">${price}</div>
          </div>
        </Col>

        {/* Right: content */}
        <Col lg={6}>
          <div className="details-panel">
            <Badge className="details-badge text-uppercase mb-3">{product.category}</Badge>
            <h1 className="display-6 fw-bold mb-3">{product.title}</h1>

            {product.rating && (
              <div className="small text-white-50 mb-2">
                ⭐ {product.rating.rate} • {product.rating.count} reviews
              </div>
            )}

            <p className="details-desc">{product.description}</p>

            <div className="d-flex align-items-center gap-2 mt-3">
              <Button variant="outline-light" className="btn-gradient-outline btn-pill">Add to Cart</Button>
              <Button as={Link} to={`/products/${id}/edit`} variant="secondary" className="btn-pill">Edit</Button>
              <Button variant="danger" className="btn-pill" onClick={() => setShowConfirm(true)}>Delete</Button>
              <Button as={Link} to="/products" variant="link" className="text-white-50 ms-auto">← Back to list</Button>
            </div>

            {message && <Alert variant={message.variant} className="mt-3 mb-0">{message.text}</Alert>}
          </div>
        </Col>
      </Row>

      <ConfirmModal
        show={showConfirm}
        onCancel={() => setShowConfirm(false)}
        onConfirm={handleDelete}
        title="Delete this product?"
        body="This sends a DELETE request to FakeStoreAPI. The API will respond 'success' but does not persist changes."
        confirmText="Delete"
        confirmVariant="danger"
      />
    </div>
  )
}
