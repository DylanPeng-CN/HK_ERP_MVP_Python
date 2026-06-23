from datetime import datetime

from sqlalchemy import DateTime, Integer, String, func
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class BusinessLead(Base):
    __tablename__ = "business_leads"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    customer_name: Mapped[str] = mapped_column(String(100), nullable=False)
    phone: Mapped[str] = mapped_column(String(30), nullable=False)
    building_name: Mapped[str] = mapped_column(String(200), nullable=False)
    follow_days: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    follow_count: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    appointment_time: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
    follow_department: Mapped[str] = mapped_column(String(100), nullable=False)
    follow_user: Mapped[str] = mapped_column(String(100), nullable=False)
    lead_type: Mapped[str] = mapped_column(String(20), nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime, nullable=False, server_default=func.now()
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, nullable=False, server_default=func.now(), onupdate=func.now()
    )
