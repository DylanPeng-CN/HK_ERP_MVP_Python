from fastapi import APIRouter

from app.dashboard.schemas import DashboardSummary
from app.dashboard.service import get_dashboard_summary

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/summary", response_model=DashboardSummary)
def read_dashboard_summary():
    return get_dashboard_summary()
