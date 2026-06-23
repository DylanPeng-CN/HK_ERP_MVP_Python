import logging
from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.customer_mgmt.router import router as customer_mgmt_router
from app.customer_mgmt.seed import seed_business_leads
from app.dashboard.router import router as dashboard_router
from app.database import SessionLocal, init_db

STATIC_DIR = Path(__file__).resolve().parent.parent / "static"
logger = logging.getLogger(__name__)

app = FastAPI(
    title="HK ERP MVP",
    description="Interview MVP Demo for commercial space design project management",
    version="0.1.0",
)

app.include_router(dashboard_router)
app.include_router(customer_mgmt_router)
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


@app.on_event("startup")
def on_startup():
    init_db()
    db = SessionLocal()
    try:
        seed_business_leads(db)
    except Exception:
        db.rollback()
        logger.exception("Failed to seed business leads demo data")
    finally:
        db.close()


@app.get("/api/health")
def health_check():
    return {"status": "ok", "message": "HK ERP MVP is running"}


@app.get("/")
def read_root():
    return FileResponse(STATIC_DIR / "index.html", media_type="text/html")
