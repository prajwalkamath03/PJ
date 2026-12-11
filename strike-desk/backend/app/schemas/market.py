from datetime import datetime
from typing import Literal
from pydantic import BaseModel, ConfigDict

class ApiMetadata(BaseModel):
    model_config = ConfigDict(extra="forbid")
    source: Literal["mock"] = "mock"
    simulated: Literal[True] = True
    generated_at: datetime
    market_status: Literal["OPEN", "CLOSED", "UNKNOWN"] = "UNKNOWN"
    timezone: str = "Asia/Kolkata"

class IndexQuote(BaseModel):
    symbol: Literal["NIFTY 50", "BANK NIFTY"]
    name: str
    last_price: float
    change: float
    change_percent: float
    currency: Literal["INR"] = "INR"

class MarketOverviewData(BaseModel):
    indices: list[IndexQuote]
    virtual_balance: float
    day_pnl: float
    open_positions: int
    available_margin: float

class MarketOverviewResponse(BaseModel):
    data: MarketOverviewData
    meta: ApiMetadata

class HealthData(BaseModel):
    status: Literal["ok"] = "ok"
    service: str = "strikedesk-api"
    version: str = "0.1.0"

class HealthResponse(BaseModel):
    data: HealthData
    meta: ApiMetadata
