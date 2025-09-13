// FakeStore Bootstrap
// #growthwithcoding
// file: src/components/ProductCard.jsx
// purpose: quick overview + landmarks for future-you
// style: concise, no fluff; readable on a glance
// safe: remove/trim freely if you prefer

// @note: imports kept tidy at top
import { Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

// @note: component shell
const ProductCard = ({ product }) => (
  <Card className="h-100 shadow-hover card-raise">
    <div className="ratio ratio-4x3">
      <img src={product.image} alt={product.title} className="object-fit-contain p-3" />
    </div>
    <Card.Body className="d-flex flex-column">
      <Card.Title className="fs-6">{product.title}</Card.Title>
      <Card.Text className="fw-bold mb-3">
        ${product.price?.toFixed ? product.price.toFixed(2) : product.price}
      </Card.Text>
      <Button as={Link} to={`/products/${product.id}`} className="mt-auto btn-gradient">
        View Details
      </Button>
    </Card.Body>
  </Card>
)

export default ProductCard