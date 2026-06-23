from app.dashboard.schemas import DashboardSummary


def get_dashboard_summary() -> DashboardSummary:
    """Return dashboard stats. Counts will be wired when CRUD modules are added."""
    return DashboardSummary(
        customer_count=0,
        project_count=0,
        task_count=0,
        active_project_count=0,
        overdue_task_count=0,
        ai_brief_count=0,
    )
