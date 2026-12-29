# Abdullah Express — React midterm project

An educational delivery-catalog website built with React, React Router and React Bootstrap. The original ten sample product images, product-detail routes and feature images are retained.

## Run locally

Requires Node.js and npm. From this repository:

```sh
npm ci
npm start
```

Open http://localhost:3000. To create a production bundle, use `npm run build`.

## Demo workflow

- Browse all ten catalog options; each detail route is associated with its own image.
- Add to the demo cart, adjust quantity or remove items. The cart is stored locally in the browser when storage is available.
- Explore feature illustrations and the support draft form.
- Support drafts remain in the browser; no backend, real orders, real payments, account collection or actual messages are connected.

Prices are illustrative. The application is a coursework demo, not a real merchant service. For static hosting, configure history fallback to index.html; Netlify-compatible redirects are included.
