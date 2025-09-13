import { Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function NotFound(){
  return (
    <div className="text-center py-5 my-5">
      <h1 className="display-5 fw-bold mb-2">404 — Not Found</h1>
      <p className="lead mb-4">We couldn't find what you were looking for.</p>
      <div className="d-flex gap-2 justify-content-center">
        <Button as={Link} to="/products" className="btn-gradient">Back to Products</Button>
        <Button as={Link} to="/" variant="outline-light" className="btn-gradient-outline">Home</Button>
      </div>
    </div>
  )
}
