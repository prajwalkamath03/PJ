from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.market_data.provider import MockMarketDataProvider
from app.schemas.market import (
    ApiMetadata,
    HealthData,
    HealthResponse,
    MarketOverviewData,
    MarketOverviewResponse,
)

settings = get_settings()
app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    description="StrikeDesk paper-trading and market-analysis API. Market data is simulated.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["GET"],
    allow_headers=["*"],
)

market_provider = MockMarketDataProvider()

def response_metadata() -> ApiMetadata:
    return ApiMetadata(
        source="mock",
        simulated=True,
        generated_at=market_provider.generated_at(),
        market_status="CLOSED",
        timezone="Asia/Kolkata",
    )

@app.get("/", tags=["system"])
def root() -> dict[str, str]:
    return {"service": "StrikeDesk API", "docs": "/docs", "health": f"{settings.api_prefix}/health"}

@app.get(f"{settings.api_prefix}/health", response_model=HealthResponse, tags=["system"])
def health() -> HealthResponse:
    return HealthResponse(data=HealthData(), meta=response_metadata())

@app.get(
    f"{settings.api_prefix}/market/overview",
    response_model=MarketOverviewResponse,
    tags=["market"],
)
def market_overview() -> MarketOverviewResponse:
    overview: MarketOverviewData = market_provider.get_overview()
    return MarketOverviewResponse(data=overview, meta=response_metadata())
