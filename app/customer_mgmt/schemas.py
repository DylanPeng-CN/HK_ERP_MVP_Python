from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class BusinessLeadOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    customer_name: str
    phone: str
    building_name: str
    follow_days: int
    follow_count: int
    appointment_time: datetime | None
    follow_department: str
    follow_user: str
    lead_type: str


class BusinessLeadListResponse(BaseModel):
    items: list[BusinessLeadOut]
    total: int
    page: int
    page_size: int = Field(description="Number of items per page")
