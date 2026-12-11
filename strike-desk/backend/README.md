# StrikeDesk API

FastAPI service for the StrikeDesk application.

## Setup (Python 3.11+ recommended)

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

- Health: http://localhost:8000/api/v1/health
- Market overview: http://localhost:8000/api/v1/market/overview
- Interactive API docs: http://localhost:8000/docs

## Tests

From the `backend` directory:

```powershell
python -m pytest -q
```

Market data is fixed mock fixture data and is never represented as a live exchange feed.
