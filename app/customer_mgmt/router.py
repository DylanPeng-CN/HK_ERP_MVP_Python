from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.customer_mgmt.schemas import BusinessLeadListResponse
from app.customer_mgmt.service import get_business_leads
from app.database import get_db

router = APIRouter(prefix="/api", tags=["customer_mgmt"])


@router.get("/business-leads", response_model=BusinessLeadListResponse)
def read_business_leads(
    lead_type: str = Query(default="all"),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),
    db: Session = Depends(get_db),
):
    return get_business_leads(
        db,
        lead_type=lead_type,
        page=page,
        page_size=page_size,
    )
