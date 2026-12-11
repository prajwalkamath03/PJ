from datetime import datetime, timezone
from typing import Protocol
from app.schemas.market import IndexQuote, MarketOverviewData

class MarketDataProvider(Protocol):
    def get_overview(self) -> MarketOverviewData: ...

class MockMarketDataProvider:
    """Stable fixtures: values intentionally remain constant for reproducible tests."""

    def get_overview(self) -> MarketOverviewData:
        return MarketOverviewData(
            indices=[
                IndexQuote(
                    symbol="NIFTY 50",
                    name="Nifty 50 Index",
                    last_price=24812.35,
                    change=167.80,
                    change_percent=0.68,
                ),
                IndexQuote(
                    symbol="BANK NIFTY",
                    name="Nifty Bank Index",
                    last_price=52438.70,
                    change=-126.40,
                    change_percent=-0.24,
                ),
            ],
            virtual_balance=100000.0,
            day_pnl=0.0,
            open_positions=0,
            available_margin=100000.0,
        )

    @staticmethod
    def generated_at() -> datetime:
        return datetime.now(timezone.utc)
