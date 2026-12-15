# Product Catalog

A single-page product catalog application built with React, TypeScript, React Router, and Tailwind CSS.

## Features

- Product catalog loaded from an external REST API.
- Loading and error states.
- Case-insensitive product search with input validation.
- Responsive product grid.
- Individual product pages with dynamic routing.
- Favorites management with shared application state.
- Real-time favorites counter.
- Unknown product and route handling.

## Technology Stack

- React
- TypeScript
- React Router
- Tailwind CSS
- Vite
- DummyJSON REST API

## Getting Started

### Install dependencies

```bash
npm ci
```

### Start the development server

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Application Routes

| Route           | Description                |
| --------------- | -------------------------- |
| `/`             | Product catalog and search |
| `/products/:id` | Product details            |
| `/favorites`    | Favorite products          |
| `*`             | Not found page             |

## Project Structure

```text
src/
├── components/
│   ├── FavoriteButton.tsx
│   ├── Navigation.tsx
│   ├── ProductCard.tsx
│   ├── ProductList.tsx
│   ├── RequestState.tsx
│   └── SearchForm.tsx
├── pages/
│   ├── CatalogPage.tsx
│   ├── FavoritesPage.tsx
│   ├── NotFoundPage.tsx
│   └── ProductPage.tsx
├── App.tsx
├── index.css
├── main.tsx
└── types.ts
```

## Data Source

The application retrieves 30 products from the DummyJSON API:

```http
GET https://dummyjson.com/products?limit=30
```

Product search and favorites management are performed on the client side without additional API requests.

Favorites are stored in the application state and preserved during navigation. A full page reload resets the favorites list.

## Architecture

The root application component manages product loading, shared favorites state, and routing.

Page components handle route-specific behavior, while reusable UI components receive data and callbacks through props.

The application uses React's built-in state management without additional state management libraries.

## Educational Context

Developed as part of the MEPhI Digital Department frontend development course.
