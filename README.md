# Connecting React (TS + TanStack Router) to a Separate Backend

A simple guide for routing your React + TypeScript frontend to a separate backend API cleanly in both development and production.

---

## 1. Keep Frontend and Backend Routes Separate

Prefix all backend endpoints with `/api` so they never collide with your TanStack Router page routes:

- **Frontend routes:** `/notes`, `/notes/$noteId`, `/settings`
- **Backend endpoints:** `/api/notes`, `/api/notes/:id`, `/api/auth/login`

---

## 2. Development: Use Vite's Dev Proxy

In development, React runs on one port (e.g. `localhost:5173`) and your backend runs on another (e.g. `localhost:3000`).

Add a `server.proxy` entry in `vite.config.ts`:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

export default defineConfig({
  plugins: [tanstackRouter({ target: 'react' }), react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
})
```

Your React app can now call `fetch('/api/notes')` without CORS issues, and HTTP-only cookies work automatically.

---

## 3. Production: Two Options

### Option A: Same-Origin Reverse Proxy (Recommended)
Put both apps behind a reverse proxy (Nginx, Caddy, Cloudflare, etc.):

- `https://yourdomain.com/api/*` → Backend server
- `https://yourdomain.com/*` → React static `dist/` files (with SPA fallback to `index.html`)

No CORS configuration needed, and `/api/...` works identically in dev and prod.

### Option B: Separate Domain (`api.yourdomain.com`)
If the backend lives on a separate domain:
1. Set `VITE_API_URL=https://api.yourdomain.com` in `.env.production` (leave it empty in `.env.development` so Vite's proxy is used).
2. Enable CORS on your backend for `https://yourdomain.com` (and `credentials: true` if using cookies).

---

## 4. Create a Typed API Helper

Centralize API calls in `src/lib/api.ts`:

```ts
const BASE_URL = import.meta.env.VITE_API_URL ?? ''

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  })

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`)
  }

  return res.json() as Promise<T>
}
```

---

## 5. Fetch Data in TanStack Router Loaders

Use `loader` in your route files to fetch data before the route renders:

```tsx
// src/routes/notes/$noteId.tsx
import { createFileRoute } from '@tanstack/react-router'
import { apiFetch } from '../../lib/api'

type Note = {
  id: string
  title: string
  content: string
}

export const Route = createFileRoute('/notes/$noteId')({
  loader: ({ params }) => apiFetch<Note>(`/api/notes/${params.noteId}`),
  component: NotePage,
})

function NotePage() {
  const note = Route.useLoaderData()

  return (
    <div>
      <h1>{note.title}</h1>
      <p>{note.content}</p>
    </div>
  )
}
```

---

## 6. Optional: End-to-End Type Safety

- **TypeScript backend (Hono, tRPC, Elysia):** Share your backend router types directly with the frontend for full autocomplete.
- **Any backend (Python, Go, Node, etc.):** Export an `openapi.json` spec and generate frontend types using `openapi-typescript`.
