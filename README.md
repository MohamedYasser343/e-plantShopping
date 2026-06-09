# e-plantShopping

**Paradise Nursery** — a shopping cart application for an online plant shop, built as the final project for the IBM *Developing Front-End Apps with React* course.

> Repository name: **e-plantShopping**

## Overview

Paradise Nursery (*"Where Green Meets Serenity"*) lets users browse a catalog of
house plants grouped into categories, add them to a shopping cart, and manage the
cart — all backed by Redux global state.

### Features

- **Landing page** with a background image, a paragraph about the company, the
  company name, and a **Get Started** button that links to the product listing page.
- **Navigation bar** (visible on the product listing and cart pages) with links to
  **Paradise Nursery (Home)**, **Plants**, and a **Cart icon** that dynamically shows
  the total number of items in the cart.
- **Product listing page** with plants grouped into multiple categories. Each plant
  is shown on a card with a thumbnail, name, description, and cost, plus an
  **Add to Cart** button that:
  - adds the plant to the cart,
  - increments the cart icon count,
  - becomes disabled and grayed out, with its label changing to **Added to Cart**.
- **Shopping cart page** that shows:
  - the total cart amount for all plants,
  - the total cost per plant type,
  - each item's thumbnail, name, and unit price,
  - **+ / -** buttons to increase or decrease quantity (with totals updating in real
    time, and the item removed when quantity drops below 1),
  - a **Delete** button to remove an item entirely,
  - a **Continue Shopping** button (back to the product listing page),
  - a **Checkout** button (shows a "coming soon" alert).

## Tech stack

- [React](https://react.dev/) (functional components, `useState`, `useEffect`)
- [Redux Toolkit](https://redux-toolkit.js.org/) (`createSlice`, `configureStore`)
- [React Redux](https://react-redux.js.org/) (`Provider`, `useSelector`, `useDispatch`)
- [Vite](https://vitejs.dev/) (build tooling and dev/preview server)

## Project structure

```
e-plantShopping/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx          # Wraps <App /> in the Redux <Provider>
    ├── store.js          # configureStore with the cart reducer
    ├── App.jsx           # Landing page + Get Started toggle
    ├── App.css           # Landing page styling / background image
    ├── AboutUs.jsx       # Company description
    ├── ProductList.jsx   # Catalog, navbar, cart icon, Add to Cart
    ├── CartSlice.jsx     # Redux slice: addItem, removeItem, updateQuantity
    └── CartItem.jsx      # Cart page: totals, quantity controls, delete
```

## Getting started

```bash
# install dependencies
npm install

# run the dev server
npm run dev

# build for production
npm run build

# preview the production build (port 4173)
npm run preview
```

## Deployment (GitHub Pages)

```bash
npm run deploy
```

This builds the app and publishes the `dist/` folder to the `gh-pages` branch. The
`base` path in `vite.config.js` is set to `/e-plantShopping/` to match the repository
name.

---

The content of this lab is licensed under Apache 2.0.
