document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("/api/dashboard/summary");
    if (!response.ok) {
      throw new Error("Failed to load dashboard summary");
    }

    const data = await response.json();
    document.getElementById("detail-customers").textContent = data.customer_count;
    document.getElementById("detail-projects").textContent = data.project_count;
    document.getElementById("detail-tasks").textContent = data.task_count;
    document.getElementById("detail-active-projects").textContent = data.active_project_count;
    document.getElementById("detail-overdue-tasks").textContent = data.overdue_task_count;
    document.getElementById("detail-ai-briefs").textContent = data.ai_brief_count;
  } catch (error) {
    console.error(error);
  }
});
