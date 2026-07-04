# ToolGate — marketing & docs site

A landing page for **ToolGate**, an open-source library that cuts unnecessary
tool calls in local LLM agents (Probe & Prefill). This repo contains:

- `frontend/` — React 18 + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + Recharts
- `backend/` — Node.js + Express mock API (newsletter capture, stats, playground decision engine)

## Quickstart

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev        # http://localhost:4000
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev         # http://localhost:5173
```

Open http://localhost:5173. The site expects the backend on `VITE_API_URL`
(default `http://localhost:4000`) for the newsletter form, live stats, and
the interactive playground / tau dial.

## What's real vs. mocked

- The **UI, animations, and interactivity** are fully functional — the tau
  dial, playground, newsletter form, and theme toggle all work end to end.
- The **decision logic** behind the playground and tau curve is a
  transparent heuristic stand-in for the real ToolGate probe (see
  `backend/src/playgroundLogic.js`), since running the actual PyTorch/
  scikit-learn probe against a loaded model is out of scope for a marketing
  site's mock backend.
- **GitHub stars / downloads** are a deterministic mock growth curve
  (`backend/src/statsData.js`) rather than a live GitHub API call.
- Newsletter emails are stored in a local JSON file
  (`backend/data/subscribers.json`), created on first run.

## Production build

```bash
cd frontend && npm run build   # outputs to frontend/dist
cd backend  && npm start       # serves the API only; deploy dist/ behind any static host
```

## License

MIT
