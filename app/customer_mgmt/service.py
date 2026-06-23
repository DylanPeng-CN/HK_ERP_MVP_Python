from sqlalchemy.orm import Session

from app.customer_mgmt.crud import list_business_leads
from app.customer_mgmt.schemas import BusinessLeadListResponse, BusinessLeadOut


def get_business_leads(
    db: Session,
    *,
    lead_type: str = "all",
    page: int = 1,
    page_size: int = 10,
) -> BusinessLeadListResponse:
    page = max(page, 1)
    page_size = min(max(page_size, 1), 100)

    items, total = list_business_leads(
        db,
        lead_type=lead_type,
        page=page,
        page_size=page_size,
    )

    return BusinessLeadListResponse(
        items=[BusinessLeadOut.model_validate(item) for item in items],
        total=total,
        page=page,
        page_size=page_size,
    )
