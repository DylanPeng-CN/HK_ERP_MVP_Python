const MODULE_META = {
  dashboard: {
    title: "Dashboard 看板",
    desc: "展示项目、任务、客户等统计信息",
  },
  customer_mgmt: {
    title: "客户管理",
    desc: "管理客户资料、联系人、品牌类型",
    subpages: {
      business_leads: {
        title: "业务线索",
        desc: "查看和分类管理业务线索跟进情况",
      },
    },
  },
  project_mgmt: {
    title: "项目管理",
    desc: "管理设计项目、预算、状态、截止日期",
  },
  task_mgmt: {
    title: "任务管理",
    desc: "管理项目任务、负责人、截止时间",
  },
  ai_brief: {
    title: "AI Brief",
    desc: "根据项目需求生成 Mock 设计 Brief",
  },
};

async function fetchDashboardSummary() {
  const response = await fetch("/api/dashboard/summary");
  if (!response.ok) {
    throw new Error("Failed to load dashboard summary");
  }
  return response.json();
}

function renderDashboardStats(data) {
  const fields = [
    ["stat-customers", data.customer_count],
    ["stat-projects", data.project_count],
    ["stat-tasks", data.task_count],
    ["stat-active-projects", data.active_project_count],
    ["stat-overdue-tasks", data.overdue_task_count],
    ["stat-ai-briefs", data.ai_brief_count],
  ];

  for (const [id, value] of fields) {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = value;
    }
  }
}

function isAppShell() {
  return Boolean(
    document.getElementById("module-title") &&
      document.getElementById("module-desc") &&
      document.querySelector(".sidebar-nav")
  );
}

function setModuleHeader(title, desc) {
  const titleEl = document.getElementById("module-title");
  const descEl = document.getElementById("module-desc");
  if (titleEl) {
    titleEl.textContent = title;
  }
  if (descEl) {
    descEl.textContent = desc;
  }
}

function switchModule(moduleId) {
  const meta = MODULE_META[moduleId];
  if (!meta) {
    return;
  }

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.module === moduleId);
  });

  document.querySelectorAll(".module-panel").forEach((panel) => {
    const isActive = panel.dataset.module === moduleId;
    panel.hidden = !isActive;
    panel.classList.toggle("active", isActive);
  });

  let title = meta.title;
  let desc = meta.desc;

  if (moduleId === "customer_mgmt" && meta.subpages) {
    const activeSub = document.querySelector("#panel-customer_mgmt .sub-nav-item.active");
    const subKey = activeSub ? activeSub.dataset.subpage : "business_leads";
    const subMeta = meta.subpages[subKey];
    if (subMeta) {
      title = `${meta.title} · ${subMeta.title}`;
      desc = subMeta.desc;
    }
  }

  setModuleHeader(title, desc);

  if (moduleId === "customer_mgmt" && window.BusinessLeadsPage) {
    window.BusinessLeadsPage.onActivated();
  }
}

function initCustomerMgmtSubNav() {
  const panel = document.getElementById("panel-customer_mgmt");
  if (!panel) {
    return;
  }

  panel.querySelectorAll(".sub-nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const subpage = btn.dataset.subpage;

      panel.querySelectorAll(".sub-nav-item").forEach((item) => {
        item.classList.toggle("active", item.dataset.subpage === subpage);
      });

      panel.querySelectorAll(".sub-panel").forEach((subPanel) => {
        subPanel.classList.toggle("active", subPanel.dataset.subpage === subpage);
      });

      const meta = MODULE_META.customer_mgmt;
      const subMeta = meta.subpages && meta.subpages[subpage];
      if (subMeta) {
        setModuleHeader(`${meta.title} · ${subMeta.title}`, subMeta.desc);
      }

      if (subpage === "business_leads" && window.BusinessLeadsPage) {
        window.BusinessLeadsPage.onActivated();
      }
    });
  });
}

function initNavigation() {
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchModule(btn.dataset.module);
    });
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  if (!isAppShell()) {
    return;
  }

  initNavigation();
  initCustomerMgmtSubNav();
  switchModule("dashboard");

  try {
    const summary = await fetchDashboardSummary();
    renderDashboardStats(summary);
  } catch (error) {
    console.error(error);
  }
});
