# Deploying SmartAg Ops to Vercel

This guide deploys the **frontend** (TanStack Start + SSR) to Vercel. The **Python FastAPI backend** must be hosted separately (Render, Railway, Fly.io, etc.) because Vercel cannot run the ML backend and large CSV datasets in the same project.

## Architecture

```
Browser  →  Vercel (SmartAg UI)  →  VITE_API_URL  →  FastAPI backend
```

## 1. Deploy the frontend to Vercel

### Option A — Vercel CLI (recommended)

```bash
cd smartag-insight
npm install -g vercel
vercel login
vercel
```

Follow the prompts:

- **Set up and deploy?** Yes
- **Which scope?** Your account/team
- **Link to existing project?** No (first time)
- **Project name?** `smartag-ops` (or your choice)
- **Root directory?** `./` (project root)

For production:

```bash
vercel --prod
```

### Option B — GitHub integration

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import the repository.
4. **Root Directory:** `smartag-insight` (if the repo root is `ARC`, set this subfolder).
5. **Framework Preset:** Other
6. **Build Command:** `npm run build`
7. **Output Directory:** `.vercel/output`
8. Click **Deploy**.

Vercel reads settings from `vercel.json` automatically.

## 2. Environment variables (Vercel dashboard)

In **Project → Settings → Environment Variables**, add:

| Variable | Value | Notes |
|----------|--------|--------|
| `VITE_API_URL` | `https://YOUR-BACKEND-URL/api` | Public URL of your deployed FastAPI service |

Example: `https://smartag-api.onrender.com/api`

Apply to **Production**, **Preview**, and **Development**.

> Without `VITE_API_URL`, the UI calls `/api` on the same Vercel domain, which will 404 unless you add a separate backend proxy.

## 3. Deploy the backend (required for live data)

The backend needs Python, ~2GB RAM for datasets, and persistent disk or bundled data.

**Render example** (`render.yaml` or manual Web Service):

- **Build:** `pip install -r backend/requirements.txt`
- **Start:** `cd backend && python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- Upload or mount the `datasets/` folder
- Set `GEMINI_API_KEY` in Render env vars (for AI Advisor)

After the backend URL is live, set `VITE_API_URL` in Vercel and redeploy the frontend.

## 4. Verify deployment

1. Open your Vercel URL — landing page at `/`
2. Sign in at `/auth` → dashboard at `/dashboard`
3. Confirm API: open browser devtools → Network → requests to your `VITE_API_URL` should return 200

## Local build test (same as Vercel)

```bash
npm run build
# Output should include .vercel/output/
```

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Dashboard shows loading forever | Set `VITE_API_URL` and redeploy |
| Build fails on Vercel | Ensure Node 20+; check build logs for Nitro errors |
| `/.vercel/output` missing locally | `vite.config.ts` must include `nitro: { preset: "vercel" }` |
| CORS errors | Enable CORS on FastAPI for your Vercel domain |

## Files

| File | Purpose |
|------|---------|
| `vercel.json` | Build/output settings for Vercel |
| `vite.config.ts` | Nitro `vercel` preset for SSR bundle |
| `.env.example` | Documents `VITE_API_URL` |
