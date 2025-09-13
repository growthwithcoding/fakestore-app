
# FakeStore E-Commerce (React + Vite + React-Bootstrap)

**Author:** Austin Carlson  
**Hashtag:** #growthwithcoding

A front-end e-commerce demo that integrates with the public **FakeStoreAPI** to practice:
routing, state, API calls (GET/POST/PUT/DELETE), **React Query caching**, loading/error states, and responsive UI with React-Bootstrap.  
Write operations are **mocked** by the API (you receive success responses, but data does not persist).

---

## ✨ Features

- **Home**: full-bleed hero with CTA and a **featured product** card  
- **Products**: grid of cards fetched from the API  
- **Product Details**: large image, category badge, rating, price, edit & delete (with confirmation modal)  
- **Add Product**: modern “product details” layout, **prefilled random image** from API on load (editable)  
- **Edit Product**: prefilled form, save (PUT), and **Back to Product** link  
- **Shared Form**: reusable `<ProductForm />` used by **Add** and **Edit**  
- **React Query**: `useProducts()` / `useProduct(id)` for data fetching + caching  
- **Error Boundary**: app-level fallback UI for render errors  
- **Navbar + Gradient Footer** across pages  
- **UX**: loading spinners, error alerts, mobile-first layout  
- **Theme**: purple + bright pink gradients, glassy cards, soft shadows

## 🧱 Tech Stack
- **React** (Vite template)
- **React Router** (v6+)
- **Axios** for HTTP
- **@tanstack/react-query** for fetching & caching
- **React-Bootstrap** + **Bootstrap 5**
- **FakeStoreAPI** as the mock backend

---

## 🚀 Quick Start

```bash
# Node 18+ recommended
npm install
npm i @tanstack/react-query
npm run dev
# open the printed local URL

npx create-vite fakestore-app --template react
cd fakestore-app
npm install
npm install react-router-dom axios react-bootstrap bootstrap @tanstack/react-query
# In src/main.jsx, import Bootstrap CSS:
#   import 'bootstrap/dist/css/bootstrap.min.css';
npm run dev

🗂 Project Structure (key files)
src/
  App.jsx
  main.jsx
  styles.css
  useProducts.js       # React Query hooks
  services/
    api.js             # axios instance + product endpoints
  components/
    AppNavbar.jsx      # responsive Navbar
    ProductCard.jsx    # product card used in listings
    ConfirmModal.jsx   # reusable confirm modal (deletes)
    ProductForm.jsx     # shared form for Add/Edit
    ErrorBoundary.jsx   # app-level error boundary
  pages/
    Home.jsx           # hero + featured product card
    Products.jsx       # /products list
    ProductDetails.jsx # /products/:id view + delete
    AddProduct.jsx     # POST with random image prefill
    EditProduct.jsx    # PUT + "Back to Product"

🔗 Routes

/ – Home (CTA + featured)

/products – Product listing

/products/:id – Product details (view, delete)

/products/:id/edit – Edit product (PUT)

/add-product – Add product (POST)

🌐 API

Base: https://fakestoreapi.com

Endpoints used:

GET /products – list

GET /products/:id – single

POST /products – create (returns success; no persistence)

PUT /products/:id – update (returns success; no persistence)

DELETE /products/:id – delete (returns success; no persistence)

Note: For the Add Product page, a random image URL is fetched from a random product on first load and prefilled into the Image field. You can overwrite it anytime.

🎨 Design Language

Color: purple → bright-pink gradients

Cards: rounded corners, elevated shadows, glassy accents

Hero: outer curved “glass” frame with glossy sheen

Accessibility: improved contrast on dark surfaces; clear focus rings via Bootstrap

✅ Presentation Checklist

Show navigation through all routes

Demonstrate loading & error states (simulate offline or slow network)

Create, edit, and delete a product (explain mock persistence)

Point out responsive design (narrow the viewport)

🧪 Tips

Use your browser devtools’ Network tab to watch requests/responses

Keep forms controlled; parse price to number before POST/PUT

Guard asynchronous state updates with a local active flag in effects

📚 Works Cited (Accessed 2025-09-13)

FakeStoreAPI — Mock e-commerce API for testing.
https://fakestoreapi.com/
React — Official docs.
https://react.dev/
Vite — Getting started.
https://vitejs.dev/guide/
TanStack Query — Docs.  
https://tanstack.com/query/latest
React Router — Docs.
https://reactrouter.com/en/main
Axios — Docs.
https://axios-http.com/
React-Bootstrap — Docs.
https://react-bootstrap.github.io/
Bootstrap 5 Examples — Inspiration used:

Product example (official): https://getbootstrap.com/docs/5.3/examples/product/
CTA Block (@ross-wille): https://bootstrapexamples.com/@ross-wille/cta-block
Product Card (@juanmz): https://bootstrapexamples.com/@juanmz/product-card
Card w/ Gradient Background (@prajwal): https://bootstrapexamples.com/@prajwal/card-w-gradient-background
Gradient Footer Component (@alaric-sloane): https://bootstrapexamples.com/@alaric-sloane/gradient-footer-component
Product Details Page (@andreas-muller): https://bootstrapexamples.com/@andreas-muller/product-details-page

© Attribution

This project is for educational purposes. All trademarks, product names, and images belong to their respective owners.
Author: Austin Carlson — #growthwithcoding
