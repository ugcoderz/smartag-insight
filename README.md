# SmartAg Ops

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

- **Node.js** 18+ and npm
- **Python** 3.11+ (3.13 supported)
- Dataset CSV files in `datasets/` (see above)
- **Optional:** [Gemini API key](https://aistudio.google.com/apikey) for AI Advisor

---

## Local development

### 1. Install frontend dependencies

```bash
npm install
```

### 2. Start the backend

From the project root:

```bash
npm run backend
```

Or on Windows PowerShell:

```bash
npm run backend:ps
```

The API runs at **http://127.0.0.1:8000** · OpenAPI docs at **http://127.0.0.1:8000/docs**

### 3. Configure backend (optional)

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```

### 4. Start the frontend

In a second terminal:

```bash
npm run dev
```

Open **http://localhost:8080** (or the port shown in the terminal).

Vite proxies `/api` → `http://127.0.0.1:8000` during development, so no extra frontend env is needed locally.

### Routes

| Path | Page |
|------|------|
| `/` | Landing page |
| `/auth` | Sign in |
| `/dashboard` | Operations dashboard |
| `/market` | Market intelligence |
| `/forecast` | Price forecast |
| `/risk` | Risk center |
| `/advisor` | AI advisor |
| `/reports` | Reports & PDF export |
| `/settings` | Settings & theme |

---

## Environment variables

### Frontend (`.env` or Vercel)

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API base URL. Defaults to `/api` (same origin). Set to e.g. `https://your-api.example.com/api` when the backend is hosted separately. |

See [`.env.example`](.env.example).

### Backend (`backend/.env`)

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Google Gemini key for AI Advisor |
| `GEMINI_MODEL` | Model name (default: `gemini-2.5-flash`) |

---

## API overview

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/dashboard?commodity=Wheat` | Full dashboard payload |
| GET | `/api/commodities` | Available crops |
| GET | `/api/markets?commodity=Wheat` | Ranked mandi list |
| GET | `/api/forecast?commodity=&market=&state=` | 7-day price forecast |
| GET | `/api/risk?commodity=Wheat` | Risk metrics and timeline |
| GET | `/api/reports` | Report catalogue |
| GET | `/api/reports/pdf?commodity=&report_type=` | PDF download |
| GET | `/api/data-quality` | Dataset health |
| POST | `/api/advisor/chat` | AI advisory chat |

Full backend documentation: [`backend/README.md`](backend/README.md)

---

## Deployment

### Frontend → Vercel

The project is configured for Vercel via Nitro (`preset: "vercel"` in [`vite.config.ts`](vite.config.ts)).

1. Push the repo to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Set **Root Directory** to `smartag-insight` if the repo root is the parent folder.
4. Add environment variable:
   - `VITE_API_URL` = your deployed backend URL + `/api`
5. Deploy.

Build command: `npm run build` · Output: `.vercel/output`

### Backend → separate host (recommended)

The Python backend loads large CSV datasets and runs ML models. It is **not suited for Vercel serverless**. Deploy it to a service with persistent disk and enough memory, for example:

- [Render](https://render.com)
- [Railway](https://railway.app)
- [Fly.io](https://fly.io)
- A VPS with `uvicorn`

Example production start:

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

Ensure the `datasets/` folder is available on the server (or mount object storage). Point the Vercel frontend’s `VITE_API_URL` at the live backend.

---

## Project structure

```
smartag-insight/
├── src/                    # React frontend
│   ├── routes/             # Pages (landing, dashboard, market, …)
│   ├── components/         # UI, shell, sidebar, maps
│   └── lib/                # API client, hooks, i18n, theme
├── backend/
│   ├── app/
│   │   ├── api/            # FastAPI routes
│   │   ├── intelligence/   # Forecast, decision, risk engines
│   │   ├── services/       # PDF generation, advisory
│   │   └── data/           # Data store & ingestion
│   ├── requirements.txt
│   └── start.py
├── datasets/               # CSV data (not committed if large)
├── vite.config.ts
├── vercel.json
└── package.json
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start frontend dev server |
| `npm run build` | Production build (Vercel/Nitro) |
| `npm run preview` | Preview production build |
| `npm run backend` | Install deps & start FastAPI |
| `npm run lint` | Run ESLint |

---

## Features in detail

- **Live mandi prices** from Agmarknet historical records
- **Gradient Boosting forecasts** with 7-day horizon and ±3% confidence bands
- **Market ranking** by price, trend, demand proxy, and transport cost
- **Risk timeline** from price volatility and weather data
- **PDF reports** with mandi prices, forecasts, and AI recommendations
- **Multilingual UI** (English, Hindi, Tamil, Telugu, Kannada, Malayalam)
- **Light / dark theme** with accent color switching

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
