# Tasks

## Phase 1 — Backend

- [x] Add `BusinessLead` model in `app/customer_mgmt/models.py`
- [x] Add schemas in `app/customer_mgmt/schemas.py`
- [x] Add crud query in `app/customer_mgmt/crud.py`
- [x] Add service in `app/customer_mgmt/service.py`
- [x] Add seed data in `app/customer_mgmt/seed.py`
- [x] Add router `GET /api/business-leads`
- [x] Register router in `app/main.py`
- [x] Import models in `init_db` and seed on startup

## Phase 2 — Frontend

- [x] Update `static/index.html` — customer_mgmt sub-nav + business leads panel
- [x] Add `static/css/modules/customer_mgmt/business_leads.css`
- [x] Add `static/js/modules/customer_mgmt/business_leads.js`
- [x] Update `static/js/main.js` — sub-page switching hook

## Phase 3 — Docs

- [x] Update `docs/PROJECT_BRIEF.md` — module map, data object, API
- [x] Create `docs/API_CONTRACT.md`
- [x] Create `docs/MODULES.md`
- [x] Create `docs/CHANGELOG.md`

## Phase 4 — Verification

- [x] Verify FastAPI starts without errors
- [x] Verify API returns paginated data with lead_type filter
- [x] Verify page renders with four tabs
- [x] Verify tab switch refreshes table
- [x] Verify empty state (via filter with no results or dedicated test)
- [x] Verify error state handling
- [x] Verify pagination controls
