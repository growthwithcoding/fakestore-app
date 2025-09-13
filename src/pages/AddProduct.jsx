import { useEffect, useState } from 'react'
import { Alert } from 'react-bootstrap'
import ProductForm from '../components/ProductForm.jsx'
import { createProduct, getProducts } from '../services/api.js'

export default function AddProduct() {
  const [initial, setInitial] = useState({ title:'', price:'', description:'', category:'', image:'' })
  const [message, setMessage] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  // Prefill a random image from the API on first load
  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const res = await getProducts()
        const items = Array.isArray(res.data) ? res.data : []
        if (!active || items.length === 0) return
        const rand = items[Math.floor(Math.random() * items.length)]
        setInitial(prev => ({ ...prev, image: rand?.image || '' }))
      } catch {}
    })()
    return () => { active = false }
  }, [])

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
      const res = await createProduct(payload)
      setMessage({ variant: 'success', text: `Created (mock): ID ${res.data?.id || 'N/A'}` })
      setInitial({ title:'', price:'', description:'', category:'', image:'' })
    } catch {
      setMessage({ variant: 'danger', text: 'Create failed.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <h2 className="mb-2">Add Product</h2>
      <p className="text-on-dark-subtle small mb-4">
        Note: FakeStoreAPI returns a success response but does not persist the new product.
      </p>

      <ProductForm
        initialValues={initial}
        onSubmit={handleSubmit}
        submitting={submitting}
        submitLabel="Create Product"
        showPreview
      />

      {message && <Alert variant={message.variant} className="mt-3 mb-0">{message.text}</Alert>}
    </div>
  )
}
