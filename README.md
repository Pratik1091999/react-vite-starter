# react-vite-starter

Production-ready React + Vite starter with Tailwind CSS, React Router v6, and Axios.

## Stack

- React 18 + Vite
- Tailwind CSS
- React Router v6
- Axios

## Structure

```
src/
├── components/    # shared UI components
├── pages/         # route-level pages
├── layouts/       # AuthLayout, MainLayout (Sidebar + Topbar)
├── services/      # axios instance, API services
├── hooks/         # custom hooks (useAuth)
├── utils/         # helpers
└── routes/        # ProtectedRoute, etc.
```

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

## Environment

See `.env.example`:

- `VITE_API_BASE_URL`

## Features

- Tailwind CSS preconfigured
- Router with public (auth) and protected layouts
- Axios instance with token + 401 handling interceptors
- `@` alias → `src`
- Sample Login + Dashboard pages
