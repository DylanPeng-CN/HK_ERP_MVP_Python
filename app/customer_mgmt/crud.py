from sqlalchemy.orm import Session

from app.customer_mgmt.models import BusinessLead

VALID_LEAD_TYPES = {"building", "department", "personal"}


def list_business_leads(
    db: Session,
    *,
    lead_type: str = "all",
    page: int = 1,
    page_size: int = 10,
) -> tuple[list[BusinessLead], int]:
    query = db.query(BusinessLead)

    if lead_type != "all" and lead_type in VALID_LEAD_TYPES:
        query = query.filter(BusinessLead.lead_type == lead_type)

    total = query.count()
    offset = (page - 1) * page_size
    items = (
        query.order_by(BusinessLead.id.asc())
        .offset(offset)
        .limit(page_size)
        .all()
    )
    return items, total
