from functools import lru_cache
import os

class Settings:
    app_name: str = "StrikeDesk API"
    api_prefix: str = "/api/v1"
    cors_origins: list[str] = [
        origin.strip()
        for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
        if origin.strip()
    ]

@lru_cache
def get_settings() -> Settings:
    return Settings()
