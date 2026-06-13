from __future__ import annotations

from fastapi import APIRouter, Query
from fastapi.responses import Response

from app.models.schemas import (
    AdvisorRequest,
    AdvisorResponse,
    CommodityInfo,
    DashboardResponse,
    DataQualityResponse,
    ForecastResponse,
    HealthResponse,
    MarketRow,
    ReportRow,
    RiskResponse,
)
from app.services import api_service

router = APIRouter()


@router.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return api_service.get_health()


@router.get("/data-quality", response_model=DataQualityResponse)
def data_quality() -> DataQualityResponse:
    return api_service.get_data_quality()


@router.get("/commodities", response_model=list[CommodityInfo])
def commodities() -> list[CommodityInfo]:
    return api_service.get_commodities()


@router.get("/dashboard", response_model=DashboardResponse)
def dashboard(
    commodity: str | None = Query(None),
    state: str | None = Query(None),
) -> DashboardResponse:
    return api_service.get_dashboard(commodity, state)


@router.get("/markets", response_model=list[MarketRow])
def markets(
    commodity: str = Query(...),
    state: str | None = Query(None),
    q: str | None = Query(None),
) -> list[MarketRow]:
    return api_service.get_markets(commodity, state, q)


@router.get("/forecast", response_model=ForecastResponse)
def forecast(
    commodity: str = Query(...),
    market: str = Query(...),
    state: str = Query(...),
) -> ForecastResponse:
    return api_service.get_forecast(commodity, market, state)


@router.get("/risk", response_model=RiskResponse)
def risk(
    commodity: str = Query(...),
    market: str | None = Query(None),
    state: str | None = Query(None),
) -> RiskResponse:
    return api_service.get_risk(commodity, market, state)


@router.get("/reports", response_model=list[ReportRow])
def reports() -> list[ReportRow]:
    return api_service.get_reports()


@router.get("/reports/pdf")
def download_report_pdf(
    commodity: str = Query(...),
    report_type: str = Query("full"),
) -> Response:
    allowed = {"market", "forecast", "risk", "supply", "full"}
    kind = report_type if report_type in allowed else "full"
    pdf_bytes = api_service.get_report_pdf(commodity, kind)
    safe_crop = commodity.replace(" ", "-").lower()
    filename = f"smartag-{safe_crop}-{kind}-report.pdf"
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )


@router.post("/advisor/chat", response_model=AdvisorResponse)
def advisor_chat(payload: AdvisorRequest) -> AdvisorResponse:
    return api_service.post_advisor(payload)
