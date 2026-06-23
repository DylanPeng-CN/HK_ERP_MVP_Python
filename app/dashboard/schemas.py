from pydantic import BaseModel


class DashboardSummary(BaseModel):
    customer_count: int
    project_count: int
    task_count: int
    active_project_count: int
    overdue_task_count: int
    ai_brief_count: int
