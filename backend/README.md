# SmartAg Ops — Intelligence Backend

Python **FastAPI** service that powers the SmartAg command center using real datasets from `/datasets`.

## Architecture

| Layer | Responsibility |
|-------|----------------|
| **Data ingestion** | Loads APMC prices, crop production, and daily weather CSVs |
| **Validation & cleaning** | Missing-value handling, anomaly clipping, parquet caching |
| **ML forecasting** | Gradient Boosting + linear fallback for 1–7 day price forecasts |
| **Decision engine** | Ranks mandis by expected revenue, trend, transport proxy, volatility |
| **Risk intelligence** | Price volatility, arrival shock, weather, transport indices |
| **Advisory (RAG-ready)** | Natural-language answers grounded in live intelligence |

## Datasets

| File | Records | Use |
|------|---------|-----|
| `agmarknet_india_historical_prices_2024_2025.csv` | ~1.1M | APMC modal prices, markets, commodities |
| `India Agriculture Crop Production.csv` | ~345K | Supply / production context |
| `india_2000_2024_daily_weather.csv` | ~91K | Weather risk for 10 Indian cities |

**Available APMC commodities:** Wheat, Mustard, Soyabean, Maize, Brinjal, Green Chilli, Cabbage, and 16 others.

## Setup

```bash
cd backend
python -m pip install -r requirements.txt
```

First startup builds a parquet cache in `backend/.cache/` (~30–60s). Subsequent loads are fast.

## Run

From project root:

```bash
npm run backend
```

Or directly:

```bash
cd backend
python -m uvicorn app.main:app --reload --port 8000
```

API docs: http://127.0.0.1:8000/docs

## Key endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Service health + data quality score |
| GET | `/api/dashboard?commodity=Wheat` | Full dashboard payload |
| GET | `/api/markets?commodity=Wheat` | Ranked market comparison |
| GET | `/api/forecast?commodity=&market=&state=` | ML price forecast |
| GET | `/api/risk?commodity=Wheat` | Risk matrix + timeline |
| GET | `/api/commodities` | Available crops |
| POST | `/api/advisor/chat` | AI advisory (data-grounded) |

## Frontend integration

Vite proxies `/api` → `http://127.0.0.1:8000`. Run both:

```bash
npm run backend   # terminal 1
npm run dev       # terminal 2
```

## Production stack (roadmap)

The codebase is structured for:

- **PostgreSQL** + SQLAlchemy ORM (replace parquet cache)
- **Redis** (cache forecasts + background jobs)
- **LangChain + LLM API** (replace rule-based advisory)
- **Joblib** model serialization to disk
