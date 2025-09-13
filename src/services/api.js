// FakeStore Bootstrap
// #growthwithcoding
// file: src/services/api.js
// purpose: quick overview + landmarks for future-you
// style: concise, no fluff; readable on a glance
// safe: remove/trim freely if you prefer

// @note: imports kept tidy at top
import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
  headers: { 'Content-Type': 'application/json' }
})

export const getProducts  = () => api.get('/products')
export const getProduct   = (id) => api.get(`/products/${id}`)
export const createProduct = (data) => api.post('/products', data)
export const updateProduct = (id, data) => api.put(`/products/${id}`, data)
export const deleteProduct = (id) => api.delete(`/products/${id}`)