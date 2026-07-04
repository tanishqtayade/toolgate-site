# ToolGate backend (mock API)

Express server backing the ToolGate marketing site.

## Endpoints

- `GET  /api/health` — health check
- `GET  /api/stats` — mock GitHub stars/downloads + benchmark data
- `POST /api/playground` — `{ prompt: string, tau?: number }` → tool-need decision
- `GET  /api/playground/tau-curve` — tool-call-rate vs accuracy curve for the tau dial
- `POST /api/newsletter` — `{ email: string }` → subscribe (stored in `data/subscribers.json`)

## Run

```bash
cp .env.example .env
npm install
npm run dev
```

Defaults to port `4000`. Set `CORS_ORIGIN` to match your frontend's origin.
