# ToolGate frontend

React + Vite + TypeScript + Tailwind CSS v4 marketing site.

## Run

```bash
cp .env.example .env   # set VITE_API_URL if the backend isn't on :4000
npm install
npm run dev
```

## Structure

- `src/components/` — all page sections and reusable UI (Button, Section, CodeBlock)
- `src/lib/api.ts` — typed fetch client for the backend
- `src/index.css` — Tailwind v4 theme tokens (`@theme`) and global styles

## Build

```bash
npm run build     # outputs to dist/
npm run preview   # serve the production build locally
```
