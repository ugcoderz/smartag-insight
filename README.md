# SmartAg Ops

AI-powered mandi intelligence for Indian agriculture. SmartAg Ops connects live APMC price data, ML forecasts, risk monitoring, and an AI advisor so farmers, FPOs, and agri operations teams can decide **where**, **when**, and **at what price** to sell.

**Live frontend:** [smartag-insight.vercel.app](https://smartag-insight.vercel.app)

---

## Features

| Module | Description |
|--------|-------------|
| **Dashboard** | KPIs, AI sell/hold recommendation, forecast chart, top markets |
| **Market Intel** | Mandi leaderboard and map with price, trend, demand, and risk |
| **Price Forecast** | 7-day ML forecast per crop and mandi with confidence bands |
| **Risk Center** | Price, arrival, weather, and transport risk with action guidance |
| **AI Advisor** | Chat grounded in live APMC data (Gemini when configured) |
| **Reports** | Live summaries and downloadable PDF reports |
| **Settings** | Profile, locale, theme (light/dark + accent colors), data prefs |

Public routes: landing page (`/`), sign-in (`/auth`), and the authenticated console under `/dashboard` and related paths.

---

## Tech stack

**Frontend**

- React 19, TanStack Router & Start, TanStack Query
- Tailwind CSS 4, Radix UI, Recharts, Leaflet, Framer Motion

**Backend**

- Python 3.11+, FastAPI, Pandas, scikit-learn (Gradient Boosting forecasts)
- ReportLab (PDF export), Google Gemini (AI advisor, optional)

**Data**

- Agmarknet APMC historical prices (~1.1M rows)
- India crop production (~345K rows)
- Daily weather for Indian cities (~91K rows)

---

## Project structure

```
smartag-insight/
├── src/                    # React frontend (routes, components, API client)
├── backend/
│   ├── app/
│   │   ├── api/            # FastAPI routes
│   │   ├── data/           # Dataset store & caching
│   │   ├── intelligence/   # Forecast, risk, decision engines
│   │   └── services/       # API service, PDF, advisory
│   ├── requirements.txt
│   └── start.py
├── datasets/               # CSV sources (required for backend)
└── package.json
```
**AI-powered mandi intelligence for Indian agriculture.**

SmartAg Ops helps farmers, FPOs, and agri operations teams decide **where**, **when**, and **at what price** to sell. The platform combines live Agmarknet APMC data, machine-learning price forecasts, risk monitoring, and a conversational AI advisor in one operations console.

---

## What it does

| Module | Description |
|--------|-------------|
| **Landing** | Public marketing page with platform overview |
| **Dashboard** | KPIs, AI sell/hold recommendation, forecast chart, top mandis |
| **Market Intel** | Ranked mandi leaderboard and interactive map |
| **Price Forecast** | 7-day ML forecasts with confidence bands and price insights |
| **Risk Center** | Volatility, weather, arrival, and transport risk indices |
| **AI Advisor** | Chat grounded in live market data (Gemini) |
| **Reports** | Live summaries and downloadable PDF exports |
| **Settings** | Profile, notifications, theme, language, data preferences |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  Frontend (React + TanStack Start/Router)                     │
│  Landing · Auth · Dashboard · Market · Forecast · Risk …    │
└──────────────────────────┬──────────────────────────────────┘
                           │  REST /api
┌──────────────────────────▼──────────────────────────────────┐
│  Backend (FastAPI + scikit-learn)                           │
│  Data store · Forecast engine · Decision engine · Risk · AI  │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│  Datasets (CSV)                                             │
│  APMC prices · Crop production · Daily weather               │
└─────────────────────────────────────────────────────────────┘
```

- **Frontend:** React 19, TanStack Router/Start, Tailwind CSS 4, Recharts, Leaflet
- **Backend:** FastAPI, pandas, scikit-learn (Gradient Boosting), ReportLab (PDFs)
- **AI:** Google Gemini for the advisor chat (optional `GEMINI_API_KEY`)

---

## Datasets

Place these files in the [`datasets/`](datasets/) folder:

| File | ~Size | Purpose |
|------|-------|---------|
| `agmarknet_india_historical_prices_2024_2025.csv` | 1.1M rows | APMC modal prices by mandi, state, commodity |
| `India Agriculture Crop Production.csv` | 345K rows | State-wise crop production |
| `india_2000_2024_daily_weather.csv` | 91K rows | Daily weather for risk modelling |

The backend caches parsed data as Parquet in `backend/.cache/` on first run (~30–60 seconds), then loads quickly on later starts.

**Commodities:** 23 crops with live APMC coverage (e.g. Wheat, Mustard, Soyabean, Maize, Brinjal, Green Chilli, Cabbage, and others).

---

## Prerequisites

- **Node.js** 20+ and npm
- **Python** 3.11+ with pip
- Dataset CSVs placed in `datasets/` (see [backend/README.md](backend/README.md))

---

## Local development

### 1. Install dependencies

```bash
# Frontend
npm install

# Backend
cd backend
python -m pip install -r requirements.txt
```

### 2. Configure environment (optional)

Create `backend/.env` for the AI advisor:

```env
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-2.5-flash
```

Without a Gemini key, the advisor falls back to rule-based responses using live market data.

### 3. Run both services

**Terminal 1 — API** (port 8000):

```bash
npm run backend
```

Or on Windows PowerShell:

```bash
npm run backend:ps
```

**Terminal 2 — Frontend** (port 5173):

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Vite proxies `/api` to `http://127.0.0.1:8000`.

> First backend startup reads the CSVs and builds a parquet cache in `backend/.cache/` (about 30–60 seconds). Later loads are much faster.

### 4. Sign in

Use the login page at `/auth`. Demo credentials are pre-filled; submit to reach the dashboard.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start frontend dev server |
| `npm run build` | Production frontend build |
| `npm run preview` | Preview production build |
| `npm run backend` | Start FastAPI backend |
| `npm run backend:ps` | Start backend (PowerShell helper) |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |

---

## API overview

Base URL: `http://127.0.0.1:8000/api` (dev) · Interactive docs: `/docs`

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Service health |
| GET | `/data-quality` | Dataset stats and engine status |
| GET | `/commodities` | Available crops |
| GET | `/dashboard?commodity=` | Full dashboard payload |
| GET | `/markets?commodity=` | Ranked mandi comparison |
| GET | `/forecast?commodity=&market=&state=` | ML price forecast |
| GET | `/risk?commodity=` | Risk metrics and timeline |
| GET | `/reports?commodity=` | Report list |
| GET | `/reports/pdf?commodity=&report_type=` | PDF download |
| POST | `/advisor/chat` | AI advisory chat |

See [backend/README.md](backend/README.md) for backend architecture details.

---

## Deployment

**Frontend (Vercel)**

```bash
npm run build
npx vercel deploy --prebuilt --prod
```

Set `VITE_API_URL` in Vercel to your production API base URL if the backend is hosted separately.

**Backend**

Deploy the `backend/` FastAPI app to any Python host (Render, Railway, Fly.io, etc.). Ensure:

- `datasets/` is available on the server or replace with object storage
- `GEMINI_API_KEY` is set in environment variables
- CORS origins in `backend/app/core/config.py` include your frontend URL

---

## Datasets

| File | Use |
|------|-----|
| `agmarknet_india_historical_prices_2024_2025.csv` | APMC modal prices by mandi, state, commodity |
| `India Agriculture Crop Production.csv` | State/district crop production |
| `india_2000_2024_daily_weather.csv` | Daily weather for risk and context |

23 commodities are covered in the price dataset (e.g. Wheat, Mustard, Soyabean, Maize). Tomato and Onion are not included in the current Agmarknet extract.

---

## License

Private / academic use. See repository owner for licensing terms.

---

## Contributing

1. Fork the repository
2. Create a feature branch
3. Run `npm run lint` and test locally with backend + frontend running
4. Open a pull request

For backend-specific details, see [`backend/README.md`](backend/README.md).
