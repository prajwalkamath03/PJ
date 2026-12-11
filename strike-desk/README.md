# StrikeDesk

Dark-mode React + TypeScript + Vite trading workspace for Indian index options and futures.

## Release 2A

- Preserves the Phase 1 dashboard, options-chain screen, navigation and responsive dark theme.
- Adds a FastAPI backend with health and market-overview endpoints.
- Connects the dashboard to a typed API client with loading, error and retry states.
- Uses deterministic mock market data for NIFTY 50 and BANK NIFTY.
- Labels all backend data as simulated; no live market feed or broker execution is connected.

## Run the frontend

From `strike-desk/`:

```powershell
npm install
npm run dev
```

Vite proxies `/api` requests to `http://127.0.0.1:8000`.

## Run the backend

In a second terminal:

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

- Health: http://localhost:8000/api/v1/health
- Market overview: http://localhost:8000/api/v1/market/overview
- API docs: http://localhost:8000/docs

## Tests and build

Frontend (from `strike-desk/`):

```powershell
npm install
npm test
npm run build
```

Backend (from `strike-desk/backend/`):

```powershell
python -m pytest -q
```

## Configuration

- Frontend: copy `.env.example` to `.env.local`. Leave `VITE_API_BASE_URL` blank to use the Vite proxy.
- Backend: copy `backend/.env.example` to `backend/.env` and adjust `CORS_ORIGINS` if your frontend uses another origin.
- Never commit API keys, broker credentials, passwords or OTPs.

## Release boundary

Release 2A intentionally does not add a database, Redis, WebSockets, live data, AI signals or order execution. These should be introduced only with the relevant persistence or streaming workflow. The chart and options-chain snapshot remain the original illustrative Phase 1 fixtures.
