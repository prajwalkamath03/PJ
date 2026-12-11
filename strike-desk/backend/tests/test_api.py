from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_returns_ok_and_mock_metadata():
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    body = response.json()
    assert body["data"]["status"] == "ok"
    assert body["meta"]["source"] == "mock"
    assert body["meta"]["simulated"] is True

def test_market_overview_contains_configured_indices_and_virtual_capital():
    response = client.get("/api/v1/market/overview")
    assert response.status_code == 200
    body = response.json()
    assert [item["symbol"] for item in body["data"]["indices"]] == ["NIFTY 50", "BANK NIFTY"]
    assert body["data"]["virtual_balance"] == 100000
    assert body["data"]["available_margin"] == 100000
    assert body["meta"]["source"] == "mock"

def test_market_overview_is_deterministic():
    first = client.get("/api/v1/market/overview").json()["data"]
    second = client.get("/api/v1/market/overview").json()["data"]
    assert first == second
