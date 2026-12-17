# PMS Frontend

The web app for the Pharmacy Management System: React 19, TypeScript and Vite, with MUI and
Ant Design available for the UI.

This is a clean starting point. It shows the API health and sign-in status. Features are built
with Spec Kit (see [docs/speckit-guide.md](../docs/speckit-guide.md) in the root repository).

## Setup

```bash
npm install
```

Create `.env.local` ([.env.example](.env.example) lists the keys):

| Variable | What it is |
| --- | --- |
| `VITE_API_BASE_URL` | Backend URL, e.g. `http://localhost:8000` |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon (public) key. Never put the service-role key here |

Everything in this file is built into the JavaScript the browser downloads.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on http://localhost:5173 |
| `npm run build` | Type-check and build into `dist/` |
| `npm test` | Vitest |
| `npm run lint` | Oxlint |

The backend only accepts requests from the origins in its `CORS_ORIGINS`, so keep port 5173.

## Code layout

```
src/
├── main.tsx            theme providers (MUI + Ant Design)
├── App.tsx             start page: API health and sign-in status
├── api/                client.ts (fetch + error envelope), index.ts (API calls)
└── supabaseClient.ts   Supabase Auth only
api/proxy.js            Vercel function forwarding /api/* to the backend
tests/                  Vitest
```
