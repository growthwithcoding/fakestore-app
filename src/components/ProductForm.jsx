import { useState, useEffect } from 'react'
import { Form, Button, Card, Row, Col } from 'react-bootstrap'

export default function ProductForm({
  initialValues = { title:'', price:'', description:'', category:'', image:'' },
  submitLabel = 'Save',
  submitting = false,
  onSubmit,
  onCancel,
  showPreview = true
}) {
  const [form, setForm] = useState(initialValues)

  useEffect(() => {
    setForm(prev => ({ ...prev, ...initialValues }))
  }, [initialValues])

  const change = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  const priceDisplay = form.price ? Number(form.price).toFixed(2) : '0.00'
  const hasImage = !!form.image

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (onSubmit) await onSubmit(form)
  }

  return (
    <Row className="g-4 align-items-stretch">
      {showPreview && (
        <Col lg={5}>
          <Card className="product-details-shell h-100 shadow-lg">
            <div className="product-details-hero p-4">
              <span className="badge text-bg-dark-subtle">Preview</span>
              <div className="ratio ratio-4x3 mt-3 bg-white rounded d-flex overflow-hidden">
                {hasImage ? (
                  <img src={form.image} alt={form.title || 'Preview'} className="object-fit-contain p-3 mx-auto" />
                ) : (
                  <div className="m-auto text-center px-3 text-dark">
                    <div className="fw-bold">{form.title || 'Product Title'}</div>
                    <div className="small text-muted">{form.category || 'Category'}</div>
                  </div>
                )}
              </div>
              <div className="price-bubble">${priceDisplay}</div>
            </div>
            <Card.Body className="product-details-body">
              <h5 className="mb-2">{form.title || 'Product Title'}</h5>
              <p className="small text-on-dark-subtle mb-0">
                {form.description || 'Your description will appear here as you type.'}
              </p>
            </Card.Body>
          </Card>
        </Col>
      )}

      <Col lg={showPreview ? 7 : 12}>
        <Card className="p-4 shadow-lg card-raise bg-white text-dark rounded-4">
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control name="title" value={form.title} onChange={change} placeholder="e.g., Minimalist Cotton Tee" required />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Price</Form.Label>
                  <Form.Control name="price" type="number" step="0.01" value={form.price} onChange={change} placeholder="19.99" required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Control name="category" value={form.category} onChange={change} placeholder="e.g., men's clothing" required />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Image URL <span className="text-muted">(optional)</span></Form.Label>
              <Form.Control name="image" type="url" value={form.image} onChange={change} placeholder="https://example.com/image.jpg" />
              <div className="form-text">Prefill with any URL. Add Product page may auto-fill a random image from the API.</div>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={5} name="description" value={form.description} onChange={change}
                placeholder="Write a concise, compelling product description..." required />
            </Form.Group>

            <div className="d-flex gap-2">
              <Button type="submit" disabled={submitting} className="btn-gradient">
                {submitting ? 'Saving...' : submitLabel}
              </Button>
              {onCancel && (
                <Button variant="outline-light" className="btn-gradient-outline" type="button" onClick={onCancel}>
                  Cancel
                </Button>
              )}
            </div>
          </Form>
        </Card>
      </Col>
    </Row>
  )
}
