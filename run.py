from pathlib import Path
import textwrap

root = Path.cwd()
edit_path = root / "src" / "pages" / "EditProduct.jsx"

fixed = """
import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Alert, Spinner, Button } from 'react-bootstrap'
import ProductForm from '../components/ProductForm.jsx'
import { updateProduct } from '../services/api.js'
import { useProduct } from '../useProducts.js'

export default function EditProduct() {
  const { id } = useParams()
  const { data: product, isLoading, isError } = useProduct(id)
  const [message, setMessage] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  if (isLoading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" />
        <div className="mt-2">Loading...</div>
      </div>
    )
  }

  if (isError || !product) {
    return (
      <div className="text-center py-5 my-5">
        <h2 className="fw-bold mb-2">Product not found</h2>
        <p className="text-white-75 mb-4">We couldn't load the product with ID <strong>#{id}</strong>.</p>
        <div className="d-flex gap-2 justify-content-center">
          <Button as={Link} to="/products" className="btn-gradient">Back to Products</Button>
          <Button as={Link} to="/" variant="outline-light" className="btn-gradient-outline">Home</Button>
        </div>
      </div>
    )
  }

  const initial = {
    title: product.title || '',
    price: product.price ?? '',
    description: product.description || '',
    category: product.category || '',
    image: product.image || ''
  }

  const handleSubmit = async (form) => {
    setSubmitting(true)
    setMessage(null)
    try {
      const payload = {
        title: form.title,
        price: parseFloat(form.price),
        description: form.description,
        category: form.category,
        ...(form.image ? { image: form.image } : {})
      }
      await updateProduct(id, payload)
      setMessage({ variant: 'success', text: 'Updated (mock) successfully.' })
    } catch {
      setMessage({ variant: 'danger', text: 'Update failed.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <div className="d-flex align-items-center mb-3">
        <h2 className="mb-0">Edit Product</h2>
        <Button as={Link} to={`/products/${id}`} variant="link" className="ms-auto text-white-50">
          ← Back to Product
        </Button>
      </div>

      <ProductForm
        initialValues={initial}
        onSubmit={handleSubmit}
        submitting={submitting}
        submitLabel="Save Changes"
        showPreview
      />

      {message && <Alert variant={message.variant} className="mt-3 mb-0">{message.text}</Alert>}
    </div>
  )
}
"""

def main():
  edit_path.parent.mkdir(parents=True, exist_ok=True)
  edit_path.write_text(textwrap.dedent(fixed).lstrip(), encoding="utf-8")
  print(f"✔ wrote {edit_path.relative_to(root)}")

if __name__ == "__main__":
  main()
